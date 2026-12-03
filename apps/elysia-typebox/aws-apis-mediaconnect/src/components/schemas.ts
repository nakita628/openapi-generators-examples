import { t } from 'elysia'

export const StringSchema = t.String()

export const BridgeFlowOutputSchema = t.Object(
  {
    FlowArn: t.Intersect([StringSchema, t.Unknown()]),
    FlowSourceArn: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The output of the bridge. A flow output is delivered to the AWS cloud.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ProtocolSchema = t.UnionEnum(
  [
    'zixi-push',
    'rtp-fec',
    'rtp',
    'zixi-pull',
    'rist',
    'st2110-jpegxs',
    'cdi',
    'srt-listener',
    'srt-caller',
    'fujitsu-qos',
    'udp',
  ],
  { default: undefined },
)

export const BridgeNetworkOutputSchema = t.Object(
  {
    IpAddress: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NetworkName: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Intersect([IntegerSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    Ttl: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'The output of the bridge. A network output is delivered to your premises.' },
)

export const BridgeOutputSchema = t.Object(
  {
    FlowOutput: t.Optional(t.Intersect([BridgeFlowOutputSchema, t.Unknown()])),
    NetworkOutput: t.Optional(t.Intersect([BridgeNetworkOutputSchema, t.Unknown()])),
  },
  { description: 'The output of the bridge.' },
)

export const ListOfBridgeOutputSchema = t.Array(BridgeOutputSchema)

export const AddBridgeOutputsResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Outputs: t.Optional(t.Intersect([ListOfBridgeOutputSchema, t.Unknown()])),
})

export const AddBridgeNetworkOutputRequestSchema = t.Object(
  {
    IpAddress: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NetworkName: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Intersect([IntegerSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    Ttl: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Add a network output to an existing bridge.' },
)

export const AddBridgeOutputRequestSchema = t.Object(
  { NetworkOutput: t.Optional(t.Intersect([AddBridgeNetworkOutputRequestSchema, t.Unknown()])) },
  { description: 'Add an output to a bridge.' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const VpcInterfaceAttachmentSchema = t.Object(
  { VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The settings for attaching a VPC interface to an resource.' },
)

export const BridgeFlowSourceSchema = t.Object(
  {
    FlowArn: t.Intersect([StringSchema, t.Unknown()]),
    FlowVpcInterfaceAttachment: t.Optional(
      t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()]),
    ),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    OutputArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.',
  },
)

export const BridgeNetworkSourceSchema = t.Object(
  {
    MulticastIp: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NetworkName: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Intersect([IntegerSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
  },
  { description: 'The source of the bridge. A network source originates at your premises.' },
)

export const BridgeSourceSchema = t.Object(
  {
    FlowSource: t.Optional(t.Intersect([BridgeFlowSourceSchema, t.Unknown()])),
    NetworkSource: t.Optional(t.Intersect([BridgeNetworkSourceSchema, t.Unknown()])),
  },
  { description: "The bridge's source." },
)

export const ListOfBridgeSourceSchema = t.Array(BridgeSourceSchema)

export const AddBridgeSourcesResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Sources: t.Optional(t.Intersect([ListOfBridgeSourceSchema, t.Unknown()])),
})

export const AddBridgeFlowSourceRequestSchema = t.Object(
  {
    FlowArn: t.Intersect([StringSchema, t.Unknown()]),
    FlowVpcInterfaceAttachment: t.Optional(
      t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()]),
    ),
    Name: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Add a flow source to an existing bridge.' },
)

export const AddBridgeNetworkSourceRequestSchema = t.Object(
  {
    MulticastIp: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NetworkName: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Intersect([IntegerSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
  },
  { description: 'Add a network source to an existing bridge.' },
)

export const AddBridgeSourceRequestSchema = t.Object(
  {
    FlowSource: t.Optional(t.Intersect([AddBridgeFlowSourceRequestSchema, t.Unknown()])),
    NetworkSource: t.Optional(t.Intersect([AddBridgeNetworkSourceRequestSchema, t.Unknown()])),
  },
  { description: 'Add a source to an existing bridge.' },
)

export const ColorimetrySchema = t.UnionEnum(
  ['BT601', 'BT709', 'BT2020', 'BT2100', 'ST2065-1', 'ST2065-3', 'XYZ'],
  { default: undefined },
)

export const RangeSchema = t.UnionEnum(['NARROW', 'FULL', 'FULLPROTECT'], { default: undefined })

export const ScanModeSchema = t.UnionEnum(
  ['progressive', 'interlace', 'progressive-segmented-frame'],
  { default: undefined },
)

export const TcsSchema = t.UnionEnum(
  ['SDR', 'PQ', 'HLG', 'LINEAR', 'BT2100LINPQ', 'BT2100LINHLG', 'ST2065-1', 'ST428-1', 'DENSITY'],
  { default: undefined },
)

export const FmtpSchema = t.Object(
  {
    ChannelOrder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Colorimetry: t.Optional(t.Intersect([ColorimetrySchema, t.Unknown()])),
    ExactFramerate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Par: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Range: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
    ScanMode: t.Optional(t.Intersect([ScanModeSchema, t.Unknown()])),
    Tcs: t.Optional(t.Intersect([TcsSchema, t.Unknown()])),
  },
  { description: 'FMTP' },
)

export const MediaStreamAttributesSchema = t.Object(
  {
    Fmtp: t.Intersect([FmtpSchema, t.Unknown()]),
    Lang: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes that are related to the media stream.' },
)

export const MediaStreamTypeSchema = t.UnionEnum(['video', 'audio', 'ancillary-data'], {
  default: undefined,
})

export const MediaStreamSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MediaStreamAttributesSchema, t.Unknown()])),
    ClockRate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Fmt: t.Intersect([IntegerSchema, t.Unknown()]),
    MediaStreamId: t.Intersect([IntegerSchema, t.Unknown()]),
    MediaStreamName: t.Intersect([StringSchema, t.Unknown()]),
    MediaStreamType: t.Intersect([MediaStreamTypeSchema, t.Unknown()]),
    VideoFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A single track or stream of media that contains video, audio, or ancillary data. After you add a media stream to a flow, you can associate it with sources and outputs on that flow, as long as they use the CDI protocol or the ST 2110 JPEG XS protocol. Each source or output can consist of one or many media streams.',
  },
)

export const ListOfMediaStreamSchema = t.Array(MediaStreamSchema)

export const AddFlowMediaStreamsResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MediaStreams: t.Optional(t.Intersect([ListOfMediaStreamSchema, t.Unknown()])),
})

export const FmtpRequestSchema = t.Object(
  {
    ChannelOrder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Colorimetry: t.Optional(t.Intersect([ColorimetrySchema, t.Unknown()])),
    ExactFramerate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Par: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Range: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
    ScanMode: t.Optional(t.Intersect([ScanModeSchema, t.Unknown()])),
    Tcs: t.Optional(t.Intersect([TcsSchema, t.Unknown()])),
  },
  { description: 'The settings that you want to use to define the media stream.' },
)

export const MediaStreamAttributesRequestSchema = t.Object(
  {
    Fmtp: t.Optional(t.Intersect([FmtpRequestSchema, t.Unknown()])),
    Lang: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes that are related to the media stream.' },
)

export const AddMediaStreamRequestSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MediaStreamAttributesRequestSchema, t.Unknown()])),
    ClockRate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaStreamId: t.Intersect([IntegerSchema, t.Unknown()]),
    MediaStreamName: t.Intersect([StringSchema, t.Unknown()]),
    MediaStreamType: t.Intersect([MediaStreamTypeSchema, t.Unknown()]),
    VideoFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The media stream that you want to add to the flow.' },
)

export const AlgorithmSchema = t.UnionEnum(['aes128', 'aes192', 'aes256'], { default: undefined })

export const KeyTypeSchema = t.UnionEnum(['speke', 'static-key', 'srt-password'], {
  default: undefined,
})

export const EncryptionSchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
    ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the encryption of the flow.' },
)

export const InterfaceSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'The VPC interface that is used for the media stream associated with the source or output.',
  },
)

export const DestinationConfigurationSchema = t.Object(
  {
    DestinationIp: t.Intersect([StringSchema, t.Unknown()]),
    DestinationPort: t.Intersect([IntegerSchema, t.Unknown()]),
    Interface: t.Intersect([InterfaceSchema, t.Unknown()]),
    OutboundIp: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The transport parameters that are associated with an outbound media stream.' },
)

export const ListOfDestinationConfigurationSchema = t.Array(DestinationConfigurationSchema)

export const EncodingNameSchema = t.UnionEnum(['jxsv', 'raw', 'smpte291', 'pcm'], {
  default: undefined,
})

export const DoubleSchema = t.Number({ format: 'double' })

export const EncoderProfileSchema = t.UnionEnum(['main', 'high'], { default: undefined })

export const EncodingParametersSchema = t.Object(
  {
    CompressionFactor: t.Intersect([DoubleSchema, t.Unknown()]),
    EncoderProfile: t.Intersect([EncoderProfileSchema, t.Unknown()]),
  },
  {
    description:
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  },
)

export const MediaStreamOutputConfigurationSchema = t.Object(
  {
    DestinationConfigurations: t.Optional(
      t.Intersect([ListOfDestinationConfigurationSchema, t.Unknown()]),
    ),
    EncodingName: t.Intersect([EncodingNameSchema, t.Unknown()]),
    EncodingParameters: t.Optional(t.Intersect([EncodingParametersSchema, t.Unknown()])),
    MediaStreamName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The media stream that is associated with the output, and the parameters for that association.',
  },
)

export const ListOfMediaStreamOutputConfigurationSchema = t.Array(
  MediaStreamOutputConfigurationSchema,
)

export const ListOfStringSchema = t.Array(StringSchema)

export const TransportSchema = t.Object(
  {
    CidrAllowList: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxSyncBuffer: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    RemoteId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SenderIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SmoothingLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourceListenerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceListenerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Attributes related to the transport stream that are used in a source or output.',
  },
)

export const ListOfIntegerSchema = t.Array(IntegerSchema)

export const OutputSchema = t.Object(
  {
    DataTransferSubscriberFeePercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    EntitlementArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ListenerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaLiveInputArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaStreamOutputConfigurations: t.Optional(
      t.Intersect([ListOfMediaStreamOutputConfigurationSchema, t.Unknown()]),
    ),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    OutputArn: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Transport: t.Optional(t.Intersect([TransportSchema, t.Unknown()])),
    VpcInterfaceAttachment: t.Optional(t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()])),
    BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BridgePorts: t.Optional(t.Intersect([ListOfIntegerSchema, t.Unknown()])),
  },
  { description: 'The settings for an output.' },
)

export const ListOfOutputSchema = t.Array(OutputSchema)

export const AddFlowOutputsResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Outputs: t.Optional(t.Intersect([ListOfOutputSchema, t.Unknown()])),
})

export const InterfaceRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'The VPC interface that you want to designate where the media stream is coming from or going to.',
  },
)

export const DestinationConfigurationRequestSchema = t.Object(
  {
    DestinationIp: t.Intersect([StringSchema, t.Unknown()]),
    DestinationPort: t.Intersect([IntegerSchema, t.Unknown()]),
    Interface: t.Intersect([InterfaceRequestSchema, t.Unknown()]),
  },
  {
    description:
      'The transport parameters that you want to associate with an outbound media stream.',
  },
)

export const ListOfDestinationConfigurationRequestSchema = t.Array(
  DestinationConfigurationRequestSchema,
)

export const EncodingParametersRequestSchema = t.Object(
  {
    CompressionFactor: t.Intersect([DoubleSchema, t.Unknown()]),
    EncoderProfile: t.Intersect([EncoderProfileSchema, t.Unknown()]),
  },
  {
    description:
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  },
)

export const MediaStreamOutputConfigurationRequestSchema = t.Object(
  {
    DestinationConfigurations: t.Optional(
      t.Intersect([ListOfDestinationConfigurationRequestSchema, t.Unknown()]),
    ),
    EncodingName: t.Intersect([EncodingNameSchema, t.Unknown()]),
    EncodingParameters: t.Optional(t.Intersect([EncodingParametersRequestSchema, t.Unknown()])),
    MediaStreamName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The media stream that you want to associate with the output, and the parameters for that association.',
  },
)

export const ListOfMediaStreamOutputConfigurationRequestSchema = t.Array(
  MediaStreamOutputConfigurationRequestSchema,
)

export const AddOutputRequestSchema = t.Object(
  {
    CidrAllowList: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    MaxLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MediaStreamOutputConfigurations: t.Optional(
      t.Intersect([ListOfMediaStreamOutputConfigurationRequestSchema, t.Unknown()]),
    ),
    MinLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    RemoteId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SmoothingLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcInterfaceAttachment: t.Optional(t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()])),
  },
  { description: 'The output that you want to add to this flow.' },
)

export const AddFlowOutputs420ExceptionSchema = t.Unknown()

export const InputConfigurationSchema = t.Object(
  {
    InputIp: t.Intersect([StringSchema, t.Unknown()]),
    InputPort: t.Intersect([IntegerSchema, t.Unknown()]),
    Interface: t.Intersect([InterfaceSchema, t.Unknown()]),
  },
  { description: 'The transport parameters that are associated with an incoming media stream.' },
)

export const ListOfInputConfigurationSchema = t.Array(InputConfigurationSchema)

export const MediaStreamSourceConfigurationSchema = t.Object(
  {
    EncodingName: t.Intersect([EncodingNameSchema, t.Unknown()]),
    InputConfigurations: t.Optional(t.Intersect([ListOfInputConfigurationSchema, t.Unknown()])),
    MediaStreamName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The media stream that is associated with the source, and the parameters for that association.',
  },
)

export const ListOfMediaStreamSourceConfigurationSchema = t.Array(
  MediaStreamSourceConfigurationSchema,
)

export const GatewayBridgeSourceSchema = t.Object(
  {
    BridgeArn: t.Intersect([StringSchema, t.Unknown()]),
    VpcInterfaceAttachment: t.Optional(t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()])),
  },
  { description: 'The source configuration for cloud flows receiving a stream from a bridge.' },
)

export const SourceSchema = t.Object(
  {
    DataTransferSubscriberFeePercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Decryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntitlementArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngestIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngestPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MediaStreamSourceConfigurations: t.Optional(
      t.Intersect([ListOfMediaStreamSourceConfigurationSchema, t.Unknown()]),
    ),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SenderIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Intersect([StringSchema, t.Unknown()]),
    Transport: t.Optional(t.Intersect([TransportSchema, t.Unknown()])),
    VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WhitelistCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayBridgeSource: t.Optional(t.Intersect([GatewayBridgeSourceSchema, t.Unknown()])),
  },
  { description: 'The settings for the source of the flow.' },
)

export const ListOfSourceSchema = t.Array(SourceSchema)

export const AddFlowSourcesResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Sources: t.Optional(t.Intersect([ListOfSourceSchema, t.Unknown()])),
})

export const InputConfigurationRequestSchema = t.Object(
  {
    InputPort: t.Intersect([IntegerSchema, t.Unknown()]),
    Interface: t.Intersect([InterfaceRequestSchema, t.Unknown()]),
  },
  {
    description:
      'The transport parameters that you want to associate with an incoming media stream.',
  },
)

export const ListOfInputConfigurationRequestSchema = t.Array(InputConfigurationRequestSchema)

export const MediaStreamSourceConfigurationRequestSchema = t.Object(
  {
    EncodingName: t.Intersect([EncodingNameSchema, t.Unknown()]),
    InputConfigurations: t.Optional(
      t.Intersect([ListOfInputConfigurationRequestSchema, t.Unknown()]),
    ),
    MediaStreamName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The definition of a media stream that you want to associate with the source.' },
)

export const ListOfMediaStreamSourceConfigurationRequestSchema = t.Array(
  MediaStreamSourceConfigurationRequestSchema,
)

export const SetGatewayBridgeSourceRequestSchema = t.Object(
  {
    BridgeArn: t.Intersect([StringSchema, t.Unknown()]),
    VpcInterfaceAttachment: t.Optional(t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()])),
  },
  { description: 'The source configuration for cloud flows receiving a stream from a bridge.' },
)

export const SetSourceRequestSchema = t.Object(
  {
    Decryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntitlementArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngestPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxSyncBuffer: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MediaStreamSourceConfigurations: t.Optional(
      t.Intersect([ListOfMediaStreamSourceConfigurationRequestSchema, t.Unknown()]),
    ),
    MinLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SenderIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceListenerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceListenerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WhitelistCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayBridgeSource: t.Optional(
      t.Intersect([SetGatewayBridgeSourceRequestSchema, t.Unknown()]),
    ),
  },
  { description: 'The settings for the source of the flow.' },
)

export const NetworkInterfaceTypeSchema = t.UnionEnum(['ena', 'efa'], { default: undefined })

export const VpcInterfaceSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NetworkInterfaceIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    NetworkInterfaceType: t.Intersect([NetworkInterfaceTypeSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    SubnetId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The settings for a VPC Source.' },
)

export const ListOfVpcInterfaceSchema = t.Array(VpcInterfaceSchema)

export const AddFlowVpcInterfacesResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VpcInterfaces: t.Optional(t.Intersect([ListOfVpcInterfaceSchema, t.Unknown()])),
})

export const VpcInterfaceRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NetworkInterfaceType: t.Optional(t.Intersect([NetworkInterfaceTypeSchema, t.Unknown()])),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    SubnetId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Desired VPC Interface for a Flow' },
)

export const MessageDetailSchema = t.Object({
  Code: t.Intersect([StringSchema, t.Unknown()]),
  Message: t.Intersect([StringSchema, t.Unknown()]),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfMessageDetailSchema = t.Array(MessageDetailSchema)

export const BridgeStateSchema = t.UnionEnum(
  [
    'CREATING',
    'STANDBY',
    'STARTING',
    'DEPLOYING',
    'ACTIVE',
    'STOPPING',
    'DELETING',
    'DELETED',
    'START_FAILED',
    'START_PENDING',
    'STOP_FAILED',
    'UPDATING',
  ],
  { default: undefined },
)

export const EgressGatewayBridgeSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MaxBitrate: t.Intersect([IntegerSchema, t.Unknown()]),
})

export const IngressGatewayBridgeSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MaxBitrate: t.Intersect([IntegerSchema, t.Unknown()]),
  MaxOutputs: t.Intersect([IntegerSchema, t.Unknown()]),
})

export const FailoverModeSchema = t.UnionEnum(['MERGE', 'FAILOVER'], { default: undefined })

export const SourcePrioritySchema = t.Object(
  { PrimarySource: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
  },
)

export const StateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const FailoverConfigSchema = t.Object(
  {
    FailoverMode: t.Optional(t.Intersect([FailoverModeSchema, t.Unknown()])),
    RecoveryWindow: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourcePriority: t.Optional(t.Intersect([SourcePrioritySchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
  },
  { description: 'The settings for source failover.' },
)

export const BridgeSchema = t.Object(
  {
    BridgeArn: t.Intersect([StringSchema, t.Unknown()]),
    BridgeMessages: t.Optional(t.Intersect([ListOfMessageDetailSchema, t.Unknown()])),
    BridgeState: t.Intersect([BridgeStateSchema, t.Unknown()]),
    EgressGatewayBridge: t.Optional(t.Intersect([EgressGatewayBridgeSchema, t.Unknown()])),
    IngressGatewayBridge: t.Optional(t.Intersect([IngressGatewayBridgeSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Outputs: t.Optional(t.Intersect([ListOfBridgeOutputSchema, t.Unknown()])),
    PlacementArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceFailoverConfig: t.Optional(t.Intersect([FailoverConfigSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfBridgeSourceSchema, t.Unknown()])),
  },
  {
    description:
      "A Bridge is the connection between your datacenter's Instances and the AWS cloud. A bridge can be used to send video from the AWS cloud to your datacenter or from your datacenter to the AWS cloud.",
  },
)

export const CreateBridgeResponseSchema = t.Object({
  Bridge: t.Optional(t.Intersect([BridgeSchema, t.Unknown()])),
})

export const CreateBridge420ExceptionSchema = t.Unknown()

export const EntitlementStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const EntitlementSchema = t.Object(
  {
    DataTransferSubscriberFeePercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    EntitlementArn: t.Intersect([StringSchema, t.Unknown()]),
    EntitlementStatus: t.Optional(t.Intersect([EntitlementStatusSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Subscribers: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  { description: 'The settings for a flow entitlement.' },
)

export const ListOfEntitlementSchema = t.Array(EntitlementSchema)

export const StatusSchema = t.UnionEnum(
  ['STANDBY', 'ACTIVE', 'UPDATING', 'DELETING', 'STARTING', 'STOPPING', 'ERROR'],
  { default: undefined },
)

export const MaintenanceDaySchema = t.UnionEnum(
  ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  { default: undefined },
)

export const MaintenanceSchema = t.Object(
  {
    MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
    MaintenanceDeadline: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceScheduledDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceStartHour: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The maintenance setting of a flow' },
)

export const FlowSchema = t.Object(
  {
    AvailabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Entitlements: t.Intersect([ListOfEntitlementSchema, t.Unknown()]),
    FlowArn: t.Intersect([StringSchema, t.Unknown()]),
    MediaStreams: t.Optional(t.Intersect([ListOfMediaStreamSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Outputs: t.Intersect([ListOfOutputSchema, t.Unknown()]),
    Source: t.Intersect([SourceSchema, t.Unknown()]),
    SourceFailoverConfig: t.Optional(t.Intersect([FailoverConfigSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfSourceSchema, t.Unknown()])),
    Status: t.Intersect([StatusSchema, t.Unknown()]),
    VpcInterfaces: t.Optional(t.Intersect([ListOfVpcInterfaceSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([MaintenanceSchema, t.Unknown()])),
  },
  { description: 'The settings for a flow, including its source, outputs, and entitlements.' },
)

export const CreateFlowResponseSchema = t.Object({
  Flow: t.Optional(t.Intersect([FlowSchema, t.Unknown()])),
})

export const GrantEntitlementRequestSchema = t.Object(
  {
    DataTransferSubscriberFeePercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    EntitlementStatus: t.Optional(t.Intersect([EntitlementStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subscribers: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  { description: 'The entitlements that you want to grant on a flow.' },
)

export const CreateFlow420ExceptionSchema = t.Unknown()

export const GatewayStateSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'ERROR', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const GatewayNetworkSchema = t.Object(
  {
    CidrBlock: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The network settings for a gateway.' },
)

export const ListOfGatewayNetworkSchema = t.Array(GatewayNetworkSchema)

export const GatewaySchema = t.Object(
  {
    EgressCidrBlocks: t.Intersect([ListOfStringSchema, t.Unknown()]),
    GatewayArn: t.Intersect([StringSchema, t.Unknown()]),
    GatewayMessages: t.Optional(t.Intersect([ListOfMessageDetailSchema, t.Unknown()])),
    GatewayState: t.Optional(t.Intersect([GatewayStateSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Networks: t.Intersect([ListOfGatewayNetworkSchema, t.Unknown()]),
  },
  { description: 'The settings for a gateway, including its networks.' },
)

export const CreateGatewayResponseSchema = t.Object({
  Gateway: t.Optional(t.Intersect([GatewaySchema, t.Unknown()])),
})

export const CreateGateway420ExceptionSchema = t.Unknown()

export const DeleteBridgeResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteFlowResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const DeleteGatewayResponseSchema = t.Object({
  GatewayArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InstanceStateSchema = t.UnionEnum(
  [
    'REGISTERING',
    'ACTIVE',
    'DEREGISTERING',
    'DEREGISTERED',
    'REGISTRATION_ERROR',
    'DEREGISTRATION_ERROR',
  ],
  { default: undefined },
)

export const DeregisterGatewayInstanceResponseSchema = t.Object({
  GatewayInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  InstanceState: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
})

export const DescribeBridgeResponseSchema = t.Object({
  Bridge: t.Optional(t.Intersect([BridgeSchema, t.Unknown()])),
})

export const MessagesSchema = t.Object(
  { Errors: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  { description: 'Messages that provide the state of the flow.' },
)

export const DescribeFlowResponseSchema = t.Object({
  Flow: t.Optional(t.Intersect([FlowSchema, t.Unknown()])),
  Messages: t.Optional(t.Intersect([MessagesSchema, t.Unknown()])),
})

export const DescribeGatewayResponseSchema = t.Object({
  Gateway: t.Optional(t.Intersect([GatewaySchema, t.Unknown()])),
})

export const BridgePlacementSchema = t.UnionEnum(['AVAILABLE', 'LOCKED'], { default: undefined })

export const ConnectionStatusSchema = t.UnionEnum(['CONNECTED', 'DISCONNECTED'], {
  default: undefined,
})

export const GatewayInstanceSchema = t.Object(
  {
    BridgePlacement: t.Intersect([BridgePlacementSchema, t.Unknown()]),
    ConnectionStatus: t.Intersect([ConnectionStatusSchema, t.Unknown()]),
    GatewayArn: t.Intersect([StringSchema, t.Unknown()]),
    GatewayInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    InstanceMessages: t.Optional(t.Intersect([ListOfMessageDetailSchema, t.Unknown()])),
    InstanceState: t.Intersect([InstanceStateSchema, t.Unknown()]),
    RunningBridgeCount: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'The settings for an instance in a gateway.' },
)

export const DescribeGatewayInstanceResponseSchema = t.Object({
  GatewayInstance: t.Optional(t.Intersect([GatewayInstanceSchema, t.Unknown()])),
})

export const DurationUnitsSchema = t.Literal('MONTHS')

export const PriceUnitsSchema = t.Literal('HOURLY')

export const ResourceTypeSchema = t.Literal('Mbps_Outbound_Bandwidth')

export const ResourceSpecificationSchema = t.Object(
  {
    ReservedBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
  },
  { description: 'A definition of what is being billed for, including the type and amount.' },
)

export const OfferingSchema = t.Object(
  {
    CurrencyCode: t.Intersect([StringSchema, t.Unknown()]),
    Duration: t.Intersect([IntegerSchema, t.Unknown()]),
    DurationUnits: t.Intersect([DurationUnitsSchema, t.Unknown()]),
    OfferingArn: t.Intersect([StringSchema, t.Unknown()]),
    OfferingDescription: t.Intersect([StringSchema, t.Unknown()]),
    PricePerUnit: t.Intersect([StringSchema, t.Unknown()]),
    PriceUnits: t.Intersect([PriceUnitsSchema, t.Unknown()]),
    ResourceSpecification: t.Intersect([ResourceSpecificationSchema, t.Unknown()]),
  },
  {
    description:
      'A savings plan that reserves a certain amount of outbound bandwidth usage at a discounted rate each month over a period of time.',
  },
)

export const DescribeOfferingResponseSchema = t.Object({
  Offering: t.Optional(t.Intersect([OfferingSchema, t.Unknown()])),
})

export const ReservationStateSchema = t.UnionEnum(['ACTIVE', 'EXPIRED', 'PROCESSING', 'CANCELED'], {
  default: undefined,
})

export const ReservationSchema = t.Object(
  {
    CurrencyCode: t.Intersect([StringSchema, t.Unknown()]),
    Duration: t.Intersect([IntegerSchema, t.Unknown()]),
    DurationUnits: t.Intersect([DurationUnitsSchema, t.Unknown()]),
    End: t.Intersect([StringSchema, t.Unknown()]),
    OfferingArn: t.Intersect([StringSchema, t.Unknown()]),
    OfferingDescription: t.Intersect([StringSchema, t.Unknown()]),
    PricePerUnit: t.Intersect([StringSchema, t.Unknown()]),
    PriceUnits: t.Intersect([PriceUnitsSchema, t.Unknown()]),
    ReservationArn: t.Intersect([StringSchema, t.Unknown()]),
    ReservationName: t.Intersect([StringSchema, t.Unknown()]),
    ReservationState: t.Intersect([ReservationStateSchema, t.Unknown()]),
    ResourceSpecification: t.Intersect([ResourceSpecificationSchema, t.Unknown()]),
    Start: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'A pricing agreement for a discounted rate for a specific outbound bandwidth that your MediaConnect account will use each month over a specific time period. The discounted rate in the reservation applies to outbound bandwidth for all flows from your account until your account reaches the amount of bandwidth in your reservation. If you use more outbound bandwidth than the agreed upon amount in a single month, the overage is charged at the on-demand rate.',
  },
)

export const DescribeReservationResponseSchema = t.Object({
  Reservation: t.Optional(t.Intersect([ReservationSchema, t.Unknown()])),
})

export const GrantFlowEntitlementsResponseSchema = t.Object({
  Entitlements: t.Optional(t.Intersect([ListOfEntitlementSchema, t.Unknown()])),
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GrantFlowEntitlements420ExceptionSchema = t.Unknown()

export const ListedBridgeSchema = t.Object(
  {
    BridgeArn: t.Intersect([StringSchema, t.Unknown()]),
    BridgeState: t.Intersect([BridgeStateSchema, t.Unknown()]),
    BridgeType: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    PlacementArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Displays details of the selected bridge.' },
)

export const ListOfListedBridgeSchema = t.Array(ListedBridgeSchema)

export const ListBridgesResponseSchema = t.Object({
  Bridges: t.Optional(t.Intersect([ListOfListedBridgeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListedEntitlementSchema = t.Object(
  {
    DataTransferSubscriberFeePercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EntitlementArn: t.Intersect([StringSchema, t.Unknown()]),
    EntitlementName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'An entitlement that has been granted to you from other AWS accounts.' },
)

export const ListOfListedEntitlementSchema = t.Array(ListedEntitlementSchema)

export const ListEntitlementsResponseSchema = t.Object({
  Entitlements: t.Optional(t.Intersect([ListOfListedEntitlementSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SourceTypeSchema = t.UnionEnum(['OWNED', 'ENTITLED'], { default: undefined })

export const ListedFlowSchema = t.Object(
  {
    AvailabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    FlowArn: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SourceType: t.Intersect([SourceTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusSchema, t.Unknown()]),
    Maintenance: t.Optional(t.Intersect([MaintenanceSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of a flow, including its ARN, Availability Zone, and source type.',
  },
)

export const ListOfListedFlowSchema = t.Array(ListedFlowSchema)

export const ListFlowsResponseSchema = t.Object({
  Flows: t.Optional(t.Intersect([ListOfListedFlowSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListedGatewayInstanceSchema = t.Object(
  {
    GatewayArn: t.Intersect([StringSchema, t.Unknown()]),
    GatewayInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    InstanceId: t.Intersect([StringSchema, t.Unknown()]),
    InstanceState: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of an instance.' },
)

export const ListOfListedGatewayInstanceSchema = t.Array(ListedGatewayInstanceSchema)

export const ListGatewayInstancesResponseSchema = t.Object({
  Instances: t.Optional(t.Intersect([ListOfListedGatewayInstanceSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListedGatewaySchema = t.Object(
  {
    GatewayArn: t.Intersect([StringSchema, t.Unknown()]),
    GatewayState: t.Intersect([GatewayStateSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Provides a summary of a gateway, including its name, ARN, and status.' },
)

export const ListOfListedGatewaySchema = t.Array(ListedGatewaySchema)

export const ListGatewaysResponseSchema = t.Object({
  Gateways: t.Optional(t.Intersect([ListOfListedGatewaySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfOfferingSchema = t.Array(OfferingSchema)

export const ListOfferingsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Offerings: t.Optional(t.Intersect([ListOfOfferingSchema, t.Unknown()])),
})

export const ListOfReservationSchema = t.Array(ReservationSchema)

export const ListReservationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Reservations: t.Optional(t.Intersect([ListOfReservationSchema, t.Unknown()])),
})

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const PurchaseOfferingResponseSchema = t.Object({
  Reservation: t.Optional(t.Intersect([ReservationSchema, t.Unknown()])),
})

export const RemoveBridgeOutputResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OutputName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveBridgeSourceResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveFlowMediaStreamResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MediaStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveFlowOutputResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OutputArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveFlowSourceResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveFlowVpcInterfaceResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NonDeletedNetworkInterfaceIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RevokeFlowEntitlementResponseSchema = t.Object({
  EntitlementArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartFlowResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const StopFlowResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const UpdateBridgeResponseSchema = t.Object({
  Bridge: t.Optional(t.Intersect([BridgeSchema, t.Unknown()])),
})

export const UpdateBridgeOutputResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Output: t.Optional(t.Intersect([BridgeOutputSchema, t.Unknown()])),
})

export const UpdateBridgeSourceResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([BridgeSourceSchema, t.Unknown()])),
})

export const DesiredStateSchema = t.UnionEnum(['ACTIVE', 'STANDBY', 'DELETED'], {
  default: undefined,
})

export const UpdateBridgeStateResponseSchema = t.Object({
  BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DesiredState: t.Optional(t.Intersect([DesiredStateSchema, t.Unknown()])),
})

export const UpdateFlowResponseSchema = t.Object({
  Flow: t.Optional(t.Intersect([FlowSchema, t.Unknown()])),
})

export const UpdateFlowEntitlementResponseSchema = t.Object({
  Entitlement: t.Optional(t.Intersect([EntitlementSchema, t.Unknown()])),
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateFlowMediaStreamResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MediaStream: t.Optional(t.Intersect([MediaStreamSchema, t.Unknown()])),
})

export const UpdateFlowOutputResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Output: t.Optional(t.Intersect([OutputSchema, t.Unknown()])),
})

export const UpdateFlowSourceResponseSchema = t.Object({
  FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
})

export const UpdateGatewayInstanceResponseSchema = t.Object({
  BridgePlacement: t.Optional(t.Intersect([BridgePlacementSchema, t.Unknown()])),
  GatewayInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfAddBridgeOutputRequestSchema = t.Array(AddBridgeOutputRequestSchema)

export const AddBridgeOutputsRequestSchema = t.Object(
  { Outputs: t.Intersect([ListOfAddBridgeOutputRequestSchema, t.Unknown()]) },
  {
    title: 'AddBridgeOutputsRequest',
    description: 'A request to add outputs to the specified bridge.',
  },
)

export const ListOfAddBridgeSourceRequestSchema = t.Array(AddBridgeSourceRequestSchema)

export const AddBridgeSourcesRequestSchema = t.Object(
  { Sources: t.Intersect([ListOfAddBridgeSourceRequestSchema, t.Unknown()]) },
  {
    title: 'AddBridgeSourcesRequest',
    description: 'A request to add sources to the specified bridge.',
  },
)

export const AddEgressGatewayBridgeRequestSchema = t.Object({
  MaxBitrate: t.Intersect([IntegerSchema, t.Unknown()]),
})

export const ListOfAddMediaStreamRequestSchema = t.Array(AddMediaStreamRequestSchema)

export const AddFlowMediaStreamsRequestSchema = t.Object(
  { MediaStreams: t.Intersect([ListOfAddMediaStreamRequestSchema, t.Unknown()]) },
  {
    title: 'AddFlowMediaStreamsRequest',
    description: 'A request to add media streams to the flow.',
  },
)

export const ListOfAddOutputRequestSchema = t.Array(AddOutputRequestSchema)

export const AddFlowOutputsRequestSchema = t.Object(
  { Outputs: t.Intersect([ListOfAddOutputRequestSchema, t.Unknown()]) },
  {
    title: 'AddFlowOutputsRequest',
    description: 'A request to add outputs to the specified flow.',
  },
)

export const ListOfSetSourceRequestSchema = t.Array(SetSourceRequestSchema)

export const AddFlowSourcesRequestSchema = t.Object(
  { Sources: t.Intersect([ListOfSetSourceRequestSchema, t.Unknown()]) },
  { title: 'AddFlowSourcesRequest', description: 'A request to add sources to the flow.' },
)

export const ListOfVpcInterfaceRequestSchema = t.Array(VpcInterfaceRequestSchema)

export const AddFlowVpcInterfacesRequestSchema = t.Object(
  { VpcInterfaces: t.Intersect([ListOfVpcInterfaceRequestSchema, t.Unknown()]) },
  {
    title: 'AddFlowVpcInterfacesRequest',
    description: 'A request to add VPC interfaces to the flow.',
  },
)

export const AddIngressGatewayBridgeRequestSchema = t.Object({
  MaxBitrate: t.Intersect([IntegerSchema, t.Unknown()]),
  MaxOutputs: t.Intersect([IntegerSchema, t.Unknown()]),
})

export const AddMaintenanceSchema = t.Object(
  {
    MaintenanceDay: t.Intersect([MaintenanceDaySchema, t.Unknown()]),
    MaintenanceStartHour: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Create maintenance setting for a flow' },
)

export const CreateBridgeRequestSchema = t.Object(
  {
    EgressGatewayBridge: t.Optional(
      t.Intersect([AddEgressGatewayBridgeRequestSchema, t.Unknown()]),
    ),
    IngressGatewayBridge: t.Optional(
      t.Intersect([AddIngressGatewayBridgeRequestSchema, t.Unknown()]),
    ),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Outputs: t.Optional(t.Intersect([ListOfAddBridgeOutputRequestSchema, t.Unknown()])),
    PlacementArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceFailoverConfig: t.Optional(t.Intersect([FailoverConfigSchema, t.Unknown()])),
    Sources: t.Intersect([ListOfAddBridgeSourceRequestSchema, t.Unknown()]),
  },
  {
    title: 'CreateBridgeRequest',
    description: 'Creates a new bridge. The request must include one source.',
  },
)

export const ListOfGrantEntitlementRequestSchema = t.Array(GrantEntitlementRequestSchema)

export const CreateFlowRequestSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Entitlements: t.Optional(t.Intersect([ListOfGrantEntitlementRequestSchema, t.Unknown()])),
    MediaStreams: t.Optional(t.Intersect([ListOfAddMediaStreamRequestSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Outputs: t.Optional(t.Intersect([ListOfAddOutputRequestSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([SetSourceRequestSchema, t.Unknown()])),
    SourceFailoverConfig: t.Optional(t.Intersect([FailoverConfigSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([ListOfSetSourceRequestSchema, t.Unknown()])),
    VpcInterfaces: t.Optional(t.Intersect([ListOfVpcInterfaceRequestSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([AddMaintenanceSchema, t.Unknown()])),
  },
  {
    title: 'CreateFlowRequest',
    description:
      'Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).',
  },
)

export const CreateGatewayRequestSchema = t.Object(
  {
    EgressCidrBlocks: t.Intersect([ListOfStringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Networks: t.Intersect([ListOfGatewayNetworkSchema, t.Unknown()]),
  },
  {
    title: 'CreateGatewayRequest',
    description: 'Creates a new gateway. The request must include at least one network (up to 4).',
  },
)

export const DeleteBridgeRequestSchema = t.Object({}, { title: 'DeleteBridgeRequest' })

export const DeleteFlowRequestSchema = t.Object({}, { title: 'DeleteFlowRequest' })

export const DeleteGatewayRequestSchema = t.Object({}, { title: 'DeleteGatewayRequest' })

export const BooleanSchema = t.Boolean()

export const DeregisterGatewayInstanceRequestSchema = t.Object(
  {},
  { title: 'DeregisterGatewayInstanceRequest' },
)

export const DescribeBridgeRequestSchema = t.Object({}, { title: 'DescribeBridgeRequest' })

export const DescribeFlowRequestSchema = t.Object({}, { title: 'DescribeFlowRequest' })

export const DescribeGatewayInstanceRequestSchema = t.Object(
  {},
  { title: 'DescribeGatewayInstanceRequest' },
)

export const DescribeGatewayRequestSchema = t.Object({}, { title: 'DescribeGatewayRequest' })

export const DescribeOfferingRequestSchema = t.Object({}, { title: 'DescribeOfferingRequest' })

export const DescribeReservationRequestSchema = t.Object(
  {},
  { title: 'DescribeReservationRequest' },
)

export const GrantFlowEntitlementsRequestSchema = t.Object(
  { Entitlements: t.Intersect([ListOfGrantEntitlementRequestSchema, t.Unknown()]) },
  {
    title: 'GrantFlowEntitlementsRequest',
    description: 'A request to grant entitlements on a flow.',
  },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListBridgesRequestSchema = t.Object({}, { title: 'ListBridgesRequest' })

export const ListEntitlementsRequestSchema = t.Object({}, { title: 'ListEntitlementsRequest' })

export const ListFlowsRequestSchema = t.Object({}, { title: 'ListFlowsRequest' })

export const ListGatewayInstancesRequestSchema = t.Object(
  {},
  { title: 'ListGatewayInstancesRequest' },
)

export const ListGatewaysRequestSchema = t.Object({}, { title: 'ListGatewaysRequest' })

export const ListOfferingsRequestSchema = t.Object({}, { title: 'ListOfferingsRequest' })

export const ListReservationsRequestSchema = t.Object({}, { title: 'ListReservationsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PurchaseOfferingRequestSchema = t.Object(
  {
    ReservationName: t.Intersect([StringSchema, t.Unknown()]),
    Start: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'PurchaseOfferingRequest', description: 'A request to purchase a offering.' },
)

export const RemoveBridgeOutputRequestSchema = t.Object({}, { title: 'RemoveBridgeOutputRequest' })

export const RemoveBridgeSourceRequestSchema = t.Object({}, { title: 'RemoveBridgeSourceRequest' })

export const RemoveFlowMediaStreamRequestSchema = t.Object(
  {},
  { title: 'RemoveFlowMediaStreamRequest' },
)

export const RemoveFlowOutputRequestSchema = t.Object({}, { title: 'RemoveFlowOutputRequest' })

export const RemoveFlowSourceRequestSchema = t.Object({}, { title: 'RemoveFlowSourceRequest' })

export const RemoveFlowVpcInterfaceRequestSchema = t.Object(
  {},
  { title: 'RemoveFlowVpcInterfaceRequest' },
)

export const RevokeFlowEntitlementRequestSchema = t.Object(
  {},
  { title: 'RevokeFlowEntitlementRequest' },
)

export const StartFlowRequestSchema = t.Object({}, { title: 'StartFlowRequest' })

export const StopFlowRequestSchema = t.Object({}, { title: 'StopFlowRequest' })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  {
    title: 'TagResourceRequest',
    description:
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateBridgeFlowSourceRequestSchema = t.Object(
  {
    FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FlowVpcInterfaceAttachment: t.Optional(
      t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()]),
    ),
  },
  { description: 'Update the flow source of the bridge.' },
)

export const UpdateBridgeNetworkOutputRequestSchema = t.Object(
  {
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    Ttl: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Update an existing network output.' },
)

export const UpdateBridgeNetworkSourceRequestSchema = t.Object(
  {
    MulticastIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
  },
  { description: 'Update the network source of the bridge.' },
)

export const UpdateBridgeOutputRequestSchema = t.Object(
  { NetworkOutput: t.Optional(t.Intersect([UpdateBridgeNetworkOutputRequestSchema, t.Unknown()])) },
  {
    title: 'UpdateBridgeOutputRequest',
    description: 'The fields that you want to update in the bridge output.',
  },
)

export const UpdateEgressGatewayBridgeRequestSchema = t.Object({
  MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const UpdateIngressGatewayBridgeRequestSchema = t.Object({
  MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  MaxOutputs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const UpdateFailoverConfigSchema = t.Object(
  {
    FailoverMode: t.Optional(t.Intersect([FailoverModeSchema, t.Unknown()])),
    RecoveryWindow: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourcePriority: t.Optional(t.Intersect([SourcePrioritySchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
  },
  { description: 'The settings for source failover.' },
)

export const UpdateBridgeRequestSchema = t.Object(
  {
    EgressGatewayBridge: t.Optional(
      t.Intersect([UpdateEgressGatewayBridgeRequestSchema, t.Unknown()]),
    ),
    IngressGatewayBridge: t.Optional(
      t.Intersect([UpdateIngressGatewayBridgeRequestSchema, t.Unknown()]),
    ),
    SourceFailoverConfig: t.Optional(t.Intersect([UpdateFailoverConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateBridgeRequest', description: 'A request to update the bridge.' },
)

export const UpdateBridgeSourceRequestSchema = t.Object(
  {
    FlowSource: t.Optional(t.Intersect([UpdateBridgeFlowSourceRequestSchema, t.Unknown()])),
    NetworkSource: t.Optional(t.Intersect([UpdateBridgeNetworkSourceRequestSchema, t.Unknown()])),
  },
  {
    title: 'UpdateBridgeSourceRequest',
    description: 'The fields that you want to update in the bridge source.',
  },
)

export const UpdateBridgeStateRequestSchema = t.Object(
  { DesiredState: t.Intersect([DesiredStateSchema, t.Unknown()]) },
  { title: 'UpdateBridgeStateRequest', description: 'A request to update the bridge state.' },
)

export const UpdateEncryptionSchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
    ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the encryption of the flow.' },
)

export const UpdateFlowEntitlementRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([UpdateEncryptionSchema, t.Unknown()])),
    EntitlementStatus: t.Optional(t.Intersect([EntitlementStatusSchema, t.Unknown()])),
    Subscribers: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    title: 'UpdateFlowEntitlementRequest',
    description: 'The entitlement fields that you want to update.',
  },
)

export const UpdateFlowMediaStreamRequestSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([MediaStreamAttributesRequestSchema, t.Unknown()])),
    ClockRate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MediaStreamType: t.Optional(t.Intersect([MediaStreamTypeSchema, t.Unknown()])),
    VideoFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'UpdateFlowMediaStreamRequest',
    description: 'The fields that you want to update in the media stream.',
  },
)

export const UpdateFlowOutputRequestSchema = t.Object(
  {
    CidrAllowList: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([UpdateEncryptionSchema, t.Unknown()])),
    MaxLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MediaStreamOutputConfigurations: t.Optional(
      t.Intersect([ListOfMediaStreamOutputConfigurationRequestSchema, t.Unknown()]),
    ),
    MinLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    RemoteId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SenderIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SmoothingLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcInterfaceAttachment: t.Optional(t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()])),
  },
  {
    title: 'UpdateFlowOutputRequest',
    description: 'The fields that you want to update in the output.',
  },
)

export const UpdateMaintenanceSchema = t.Object(
  {
    MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
    MaintenanceScheduledDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceStartHour: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Update maintenance setting for a flow' },
)

export const UpdateFlowRequestSchema = t.Object(
  {
    SourceFailoverConfig: t.Optional(t.Intersect([UpdateFailoverConfigSchema, t.Unknown()])),
    Maintenance: t.Optional(t.Intersect([UpdateMaintenanceSchema, t.Unknown()])),
  },
  { title: 'UpdateFlowRequest', description: 'A request to update flow.' },
)

export const UpdateGatewayBridgeSourceRequestSchema = t.Object(
  {
    BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcInterfaceAttachment: t.Optional(t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()])),
  },
  { description: 'The source configuration for cloud flows receiving a stream from a bridge.' },
)

export const UpdateFlowSourceRequestSchema = t.Object(
  {
    Decryption: t.Optional(t.Intersect([UpdateEncryptionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntitlementArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngestPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxSyncBuffer: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MediaStreamSourceConfigurations: t.Optional(
      t.Intersect([ListOfMediaStreamSourceConfigurationRequestSchema, t.Unknown()]),
    ),
    MinLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SenderIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceListenerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceListenerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WhitelistCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayBridgeSource: t.Optional(
      t.Intersect([UpdateGatewayBridgeSourceRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateFlowSourceRequest', description: 'A request to update the source of a flow.' },
)

export const UpdateGatewayInstanceRequestSchema = t.Object(
  { BridgePlacement: t.Optional(t.Intersect([BridgePlacementSchema, t.Unknown()])) },
  {
    title: 'UpdateGatewayInstanceRequest',
    description: 'A request to update gateway instance state.',
  },
)
