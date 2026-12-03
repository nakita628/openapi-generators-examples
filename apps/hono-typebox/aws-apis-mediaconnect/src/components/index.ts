import { Type, type Static } from 'typebox'

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const BridgeFlowOutputSchema = Type.Object(
  {
    FlowArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the cloud flow.' }),
    ]),
    FlowSourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the flow source.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The name of the bridge's output." }),
    ]),
  },
  { description: 'The output of the bridge. A flow output is delivered to the AWS cloud.' },
)

export type BridgeFlowOutput = Static<typeof BridgeFlowOutputSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const ProtocolSchema = Type.Union([
  Type.Literal('zixi-push'),
  Type.Literal('rtp-fec'),
  Type.Literal('rtp'),
  Type.Literal('zixi-pull'),
  Type.Literal('rist'),
  Type.Literal('st2110-jpegxs'),
  Type.Literal('cdi'),
  Type.Literal('srt-listener'),
  Type.Literal('srt-caller'),
  Type.Literal('fujitsu-qos'),
  Type.Literal('udp'),
])

export type Protocol = Static<typeof ProtocolSchema>

export const BridgeNetworkOutputSchema = Type.Object(
  {
    IpAddress: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The network output IP Address.' }),
    ]),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The network output name.' })]),
    NetworkName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The network output's gateway network name." }),
    ]),
    Port: Type.Intersect([IntegerSchema, Type.Any({ description: 'The network output port.' })]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The network output protocol.' }),
    ]),
    Ttl: Type.Intersect([IntegerSchema, Type.Any({ description: 'The network output TTL.' })]),
  },
  { description: 'The output of the bridge. A network output is delivered to your premises.' },
)

export type BridgeNetworkOutput = Static<typeof BridgeNetworkOutputSchema>

export const BridgeOutputSchema = Type.Object(
  {
    FlowOutput: Type.Optional(Type.Intersect([BridgeFlowOutputSchema, Type.Any()])),
    NetworkOutput: Type.Optional(Type.Intersect([BridgeNetworkOutputSchema, Type.Any()])),
  },
  { description: 'The output of the bridge.' },
)

export type BridgeOutput = Static<typeof BridgeOutputSchema>

export const ListOfBridgeOutputSchema = Type.Array(BridgeOutputSchema)

export type ListOfBridgeOutput = Static<typeof ListOfBridgeOutputSchema>

export const AddBridgeOutputsResponseSchema = Type.Object({
  BridgeArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ]),
  ),
  Outputs: Type.Optional(
    Type.Intersect([
      ListOfBridgeOutputSchema,
      Type.Any({ description: 'The outputs that you added to this bridge.' }),
    ]),
  ),
})

export type AddBridgeOutputsResponse = Static<typeof AddBridgeOutputsResponseSchema>

export const AddBridgeNetworkOutputRequestSchema = Type.Object(
  {
    IpAddress: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The network output IP Address.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The network output name. This name is used to reference the output and must be unique among outputs in this bridge.',
      }),
    ]),
    NetworkName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The network output's gateway network name." }),
    ]),
    Port: Type.Intersect([IntegerSchema, Type.Any({ description: 'The network output port.' })]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The network output protocol.' }),
    ]),
    Ttl: Type.Intersect([IntegerSchema, Type.Any({ description: 'The network output TTL.' })]),
  },
  { description: 'Add a network output to an existing bridge.' },
)

export type AddBridgeNetworkOutputRequest = Static<typeof AddBridgeNetworkOutputRequestSchema>

export const AddBridgeOutputRequestSchema = Type.Object(
  {
    NetworkOutput: Type.Optional(Type.Intersect([AddBridgeNetworkOutputRequestSchema, Type.Any()])),
  },
  { description: 'Add an output to a bridge.' },
)

export type AddBridgeOutputRequest = Static<typeof AddBridgeOutputRequestSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any()

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any()

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = Type.Any()

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any()

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const VpcInterfaceAttachmentSchema = Type.Object(
  {
    VpcInterfaceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the VPC interface to use for this resource.' }),
      ]),
    ),
  },
  { description: 'The settings for attaching a VPC interface to an resource.' },
)

export type VpcInterfaceAttachment = Static<typeof VpcInterfaceAttachmentSchema>

export const BridgeFlowSourceSchema = Type.Object(
  {
    FlowArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the cloud flow used as a source of this bridge.' }),
    ]),
    FlowVpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this source.',
        }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the flow source.' })]),
    OutputArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Number (ARN) of the output.' }),
      ]),
    ),
  },
  {
    description:
      'The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.',
  },
)

export type BridgeFlowSource = Static<typeof BridgeFlowSourceSchema>

export const BridgeNetworkSourceSchema = Type.Object(
  {
    MulticastIp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The network source multicast IP.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the network source.' }),
    ]),
    NetworkName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The network source's gateway network name." }),
    ]),
    Port: Type.Intersect([IntegerSchema, Type.Any({ description: 'The network source port.' })]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The network source protocol.' }),
    ]),
  },
  { description: 'The source of the bridge. A network source originates at your premises.' },
)

export type BridgeNetworkSource = Static<typeof BridgeNetworkSourceSchema>

export const BridgeSourceSchema = Type.Object(
  {
    FlowSource: Type.Optional(Type.Intersect([BridgeFlowSourceSchema, Type.Any()])),
    NetworkSource: Type.Optional(Type.Intersect([BridgeNetworkSourceSchema, Type.Any()])),
  },
  { description: "The bridge's source." },
)

export type BridgeSource = Static<typeof BridgeSourceSchema>

export const ListOfBridgeSourceSchema = Type.Array(BridgeSourceSchema)

export type ListOfBridgeSource = Static<typeof ListOfBridgeSourceSchema>

export const AddBridgeSourcesResponseSchema = Type.Object({
  BridgeArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ]),
  ),
  Sources: Type.Optional(
    Type.Intersect([
      ListOfBridgeSourceSchema,
      Type.Any({ description: 'The sources that you added to this bridge.' }),
    ]),
  ),
})

export type AddBridgeSourcesResponse = Static<typeof AddBridgeSourcesResponseSchema>

export const AddBridgeFlowSourceRequestSchema = Type.Object(
  {
    FlowArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of the cloud flow to use as a source of this bridge.',
      }),
    ]),
    FlowVpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this source.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the flow source. This name is used to reference the source and must be unique among sources in this bridge.',
      }),
    ]),
  },
  { description: 'Add a flow source to an existing bridge.' },
)

export type AddBridgeFlowSourceRequest = Static<typeof AddBridgeFlowSourceRequestSchema>

export const AddBridgeNetworkSourceRequestSchema = Type.Object(
  {
    MulticastIp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The network source multicast IP.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the network source. This name is used to reference the source and must be unique among sources in this bridge.',
      }),
    ]),
    NetworkName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The network source's gateway network name." }),
    ]),
    Port: Type.Intersect([IntegerSchema, Type.Any({ description: 'The network source port.' })]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The network source protocol.' }),
    ]),
  },
  { description: 'Add a network source to an existing bridge.' },
)

export type AddBridgeNetworkSourceRequest = Static<typeof AddBridgeNetworkSourceRequestSchema>

export const AddBridgeSourceRequestSchema = Type.Object(
  {
    FlowSource: Type.Optional(Type.Intersect([AddBridgeFlowSourceRequestSchema, Type.Any()])),
    NetworkSource: Type.Optional(Type.Intersect([AddBridgeNetworkSourceRequestSchema, Type.Any()])),
  },
  { description: 'Add a source to an existing bridge.' },
)

export type AddBridgeSourceRequest = Static<typeof AddBridgeSourceRequestSchema>

export const ColorimetrySchema = Type.Union([
  Type.Literal('BT601'),
  Type.Literal('BT709'),
  Type.Literal('BT2020'),
  Type.Literal('BT2100'),
  Type.Literal('ST2065-1'),
  Type.Literal('ST2065-3'),
  Type.Literal('XYZ'),
])

export type Colorimetry = Static<typeof ColorimetrySchema>

export const RangeSchema = Type.Union([
  Type.Literal('NARROW'),
  Type.Literal('FULL'),
  Type.Literal('FULLPROTECT'),
])

export type Range = Static<typeof RangeSchema>

export const ScanModeSchema = Type.Union([
  Type.Literal('progressive'),
  Type.Literal('interlace'),
  Type.Literal('progressive-segmented-frame'),
])

export type ScanMode = Static<typeof ScanModeSchema>

export const TcsSchema = Type.Union([
  Type.Literal('SDR'),
  Type.Literal('PQ'),
  Type.Literal('HLG'),
  Type.Literal('LINEAR'),
  Type.Literal('BT2100LINPQ'),
  Type.Literal('BT2100LINHLG'),
  Type.Literal('ST2065-1'),
  Type.Literal('ST428-1'),
  Type.Literal('DENSITY'),
])

export type Tcs = Static<typeof TcsSchema>

export const FmtpSchema = Type.Object(
  {
    ChannelOrder: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The format of the audio channel.' })]),
    ),
    Colorimetry: Type.Optional(
      Type.Intersect([
        ColorimetrySchema,
        Type.Any({ description: 'The format that is used for the representation of color.' }),
      ]),
    ),
    ExactFramerate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
        }),
      ]),
    ),
    Par: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The pixel aspect ratio (PAR) of the video.' }),
      ]),
    ),
    Range: Type.Optional(
      Type.Intersect([RangeSchema, Type.Any({ description: 'The encoding range of the video.' })]),
    ),
    ScanMode: Type.Optional(
      Type.Intersect([
        ScanModeSchema,
        Type.Any({
          description: 'The type of compression that was used to smooth the video’s appearance',
        }),
      ]),
    ),
    Tcs: Type.Optional(
      Type.Intersect([
        TcsSchema,
        Type.Any({
          description: 'The transfer characteristic system (TCS) that is used in the video.',
        }),
      ]),
    ),
  },
  { description: 'FMTP' },
)

export type Fmtp = Static<typeof FmtpSchema>

export const MediaStreamAttributesSchema = Type.Object(
  {
    Fmtp: Type.Intersect([
      FmtpSchema,
      Type.Any({ description: 'A set of parameters that define the media stream.' }),
    ]),
    Lang: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The audio language, in a format that is recognized by the receiver.',
        }),
      ]),
    ),
  },
  { description: 'Attributes that are related to the media stream.' },
)

export type MediaStreamAttributes = Static<typeof MediaStreamAttributesSchema>

export const MediaStreamTypeSchema = Type.Union([
  Type.Literal('video'),
  Type.Literal('audio'),
  Type.Literal('ancillary-data'),
])

export type MediaStreamType = Static<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MediaStreamAttributesSchema,
        Type.Any({ description: 'Attributes that are related to the media stream.' }),
      ]),
    ),
    ClockRate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The sample rate for the stream. This value is measured in Hz.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description that can help you quickly identify what your media stream is used for.',
        }),
      ]),
    ),
    Fmt: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The format type number (sometimes referred to as RTP payload type) of the media stream. MediaConnect assigns this value to the media stream. For ST 2110 JPEG XS outputs, you need to provide this value to the receiver.',
      }),
    ]),
    MediaStreamId: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'A unique identifier for the media stream.' }),
    ]),
    MediaStreamName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name that helps you distinguish one media stream from another.' }),
    ]),
    MediaStreamType: Type.Intersect([
      MediaStreamTypeSchema,
      Type.Any({ description: 'The type of media stream.' }),
    ]),
    VideoFormat: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The resolution of the video.' })]),
    ),
  },
  {
    description:
      'A single track or stream of media that contains video, audio, or ancillary data. After you add a media stream to a flow, you can associate it with sources and outputs on that flow, as long as they use the CDI protocol or the ST 2110 JPEG XS protocol. Each source or output can consist of one or many media streams.',
  },
)

export type MediaStream = Static<typeof MediaStreamSchema>

export const ListOfMediaStreamSchema = Type.Array(MediaStreamSchema)

export type ListOfMediaStream = Static<typeof ListOfMediaStreamSchema>

export const AddFlowMediaStreamsResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that you added media streams to.' }),
    ]),
  ),
  MediaStreams: Type.Optional(
    Type.Intersect([
      ListOfMediaStreamSchema,
      Type.Any({ description: 'The media streams that you added to the flow.' }),
    ]),
  ),
})

export type AddFlowMediaStreamsResponse = Static<typeof AddFlowMediaStreamsResponseSchema>

export const FmtpRequestSchema = Type.Object(
  {
    ChannelOrder: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The format of the audio channel.' })]),
    ),
    Colorimetry: Type.Optional(
      Type.Intersect([
        ColorimetrySchema,
        Type.Any({ description: 'The format that is used for the representation of color.' }),
      ]),
    ),
    ExactFramerate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
        }),
      ]),
    ),
    Par: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The pixel aspect ratio (PAR) of the video.' }),
      ]),
    ),
    Range: Type.Optional(
      Type.Intersect([RangeSchema, Type.Any({ description: 'The encoding range of the video.' })]),
    ),
    ScanMode: Type.Optional(
      Type.Intersect([
        ScanModeSchema,
        Type.Any({
          description: 'The type of compression that was used to smooth the video’s appearance.',
        }),
      ]),
    ),
    Tcs: Type.Optional(
      Type.Intersect([
        TcsSchema,
        Type.Any({
          description: 'The transfer characteristic system (TCS) that is used in the video.',
        }),
      ]),
    ),
  },
  { description: 'The settings that you want to use to define the media stream.' },
)

export type FmtpRequest = Static<typeof FmtpRequestSchema>

export const MediaStreamAttributesRequestSchema = Type.Object(
  {
    Fmtp: Type.Optional(
      Type.Intersect([
        FmtpRequestSchema,
        Type.Any({ description: 'The settings that you want to use to define the media stream.' }),
      ]),
    ),
    Lang: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The audio language, in a format that is recognized by the receiver.',
        }),
      ]),
    ),
  },
  { description: 'Attributes that are related to the media stream.' },
)

export type MediaStreamAttributesRequest = Static<typeof MediaStreamAttributesRequestSchema>

export const AddMediaStreamRequestSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MediaStreamAttributesRequestSchema,
        Type.Any({
          description: 'The attributes that you want to assign to the new media stream.',
        }),
      ]),
    ),
    ClockRate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description that can help you quickly identify what your media stream is used for.',
        }),
      ]),
    ),
    MediaStreamId: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'A unique identifier for the media stream.' }),
    ]),
    MediaStreamName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name that helps you distinguish one media stream from another.' }),
    ]),
    MediaStreamType: Type.Intersect([
      MediaStreamTypeSchema,
      Type.Any({ description: 'The type of media stream.' }),
    ]),
    VideoFormat: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The resolution of the video.' })]),
    ),
  },
  { description: 'The media stream that you want to add to the flow.' },
)

export type AddMediaStreamRequest = Static<typeof AddMediaStreamRequestSchema>

export const AlgorithmSchema = Type.Union([
  Type.Literal('aes128'),
  Type.Literal('aes192'),
  Type.Literal('aes256'),
])

export type Algorithm = Static<typeof AlgorithmSchema>

export const KeyTypeSchema = Type.Union([
  Type.Literal('speke'),
  Type.Literal('static-key'),
  Type.Literal('srt-password'),
])

export type KeyType = Static<typeof KeyTypeSchema>

export const EncryptionSchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        AlgorithmSchema,
        Type.Any({
          description:
            'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
        }),
      ]),
    ),
    ConstantInitializationVector: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
        }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
    KeyType: Type.Optional(
      Type.Intersect([
        KeyTypeSchema,
        Type.Any({
          description:
            'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
      }),
    ]),
    SecretArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
  },
  { description: 'Information about the encryption of the flow.' },
)

export type Encryption = Static<typeof EncryptionSchema>

export const InterfaceSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the VPC interface.' }),
    ]),
  },
  {
    description:
      'The VPC interface that is used for the media stream associated with the source or output.',
  },
)

export type Interface = Static<typeof InterfaceSchema>

export const DestinationConfigurationSchema = Type.Object(
  {
    DestinationIp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IP address where contents of the media stream will be sent.' }),
    ]),
    DestinationPort: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The port to use when the content of the media stream is distributed to the output.',
      }),
    ]),
    Interface: Type.Intersect([
      InterfaceSchema,
      Type.Any({
        description:
          'The VPC interface that is used for the media stream associated with the output.',
      }),
    ]),
    OutboundIp: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The IP address that the receiver requires in order to establish a connection with the flow. This value is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the CDI or ST 2110 JPEG XS protocol.',
      }),
    ]),
  },
  { description: 'The transport parameters that are associated with an outbound media stream.' },
)

export type DestinationConfiguration = Static<typeof DestinationConfigurationSchema>

export const ListOfDestinationConfigurationSchema = Type.Array(DestinationConfigurationSchema)

export type ListOfDestinationConfiguration = Static<typeof ListOfDestinationConfigurationSchema>

export const EncodingNameSchema = Type.Union([
  Type.Literal('jxsv'),
  Type.Literal('raw'),
  Type.Literal('smpte291'),
  Type.Literal('pcm'),
])

export type EncodingName = Static<typeof EncodingNameSchema>

export const DoubleSchema = Type.Number()

export type Double = Static<typeof DoubleSchema>

export const EncoderProfileSchema = Type.Union([Type.Literal('main'), Type.Literal('high')])

export type EncoderProfile = Static<typeof EncoderProfileSchema>

export const EncodingParametersSchema = Type.Object(
  {
    CompressionFactor: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
      }),
    ]),
    EncoderProfile: Type.Intersect([
      EncoderProfileSchema,
      Type.Any({
        description:
          'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol.',
      }),
    ]),
  },
  {
    description:
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  },
)

export type EncodingParameters = Static<typeof EncodingParametersSchema>

export const MediaStreamOutputConfigurationSchema = Type.Object(
  {
    DestinationConfigurations: Type.Optional(
      Type.Intersect([
        ListOfDestinationConfigurationSchema,
        Type.Any({
          description:
            'The transport parameters that are associated with each outbound media stream.',
        }),
      ]),
    ),
    EncodingName: Type.Intersect([
      EncodingNameSchema,
      Type.Any({
        description:
          'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
      }),
    ]),
    EncodingParameters: Type.Optional(
      Type.Intersect([EncodingParametersSchema, Type.Any({ description: 'Encoding parameters' })]),
    ),
    MediaStreamName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the media stream.' }),
    ]),
  },
  {
    description:
      'The media stream that is associated with the output, and the parameters for that association.',
  },
)

export type MediaStreamOutputConfiguration = Static<typeof MediaStreamOutputConfigurationSchema>

export const ListOfMediaStreamOutputConfigurationSchema = Type.Array(
  MediaStreamOutputConfigurationSchema,
)

export type ListOfMediaStreamOutputConfiguration = Static<
  typeof ListOfMediaStreamOutputConfigurationSchema
>

export const ListOfStringSchema = Type.Array(StringSchema)

export type ListOfString = Static<typeof ListOfStringSchema>

export const TransportSchema = Type.Object(
  {
    CidrAllowList: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
        }),
      ]),
    ),
    MaxLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        }),
      ]),
    ),
    MaxSyncBuffer: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the buffer (in milliseconds) to use to sync incoming source data.',
        }),
      ]),
    ),
    MinLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        }),
      ]),
    ),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The protocol that is used by the source or output.' }),
    ]),
    RemoteId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The remote ID for the Zixi-pull stream.' }),
      ]),
    ),
    SenderControlPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        }),
      ]),
    ),
    SenderIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the flow communicates with to initiate connection with the sender.',
        }),
      ]),
    ),
    SmoothingLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
        }),
      ]),
    ),
    SourceListenerAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Source IP or domain name for SRT-caller protocol.' }),
      ]),
    ),
    SourceListenerPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Source port for SRT-caller protocol.' }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        }),
      ]),
    ),
  },
  {
    description: 'Attributes related to the transport stream that are used in a source or output.',
  },
)

export type Transport = Static<typeof TransportSchema>

export const ListOfIntegerSchema = Type.Array(IntegerSchema)

export type ListOfInteger = Static<typeof ListOfIntegerSchema>

export const OutputSchema = Type.Object(
  {
    DataTransferSubscriberFeePercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the output.' })]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The address where you want to send the output.' }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
        }),
      ]),
    ),
    EntitlementArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ARN of the entitlement on the originator''s flow. This value is relevant only on entitled flows.",
        }),
      ]),
    ),
    ListenerAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the receiver requires in order to establish a connection with the flow. For public networking, the ListenerAddress is represented by the elastic IP address of the flow. For private networking, the ListenerAddress is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the Zixi pull or SRT listener protocol.',
        }),
      ]),
    ),
    MediaLiveInputArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The input ARN of the AWS Elemental MediaLive channel. This parameter is relevant only for outputs that were added by creating a MediaLive input.',
        }),
      ]),
    ),
    MediaStreamOutputConfigurations: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamOutputConfigurationSchema,
        Type.Any({
          description:
            'The configuration for each media stream that is associated with the output.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the output. This value must be unique within the current flow.',
      }),
    ]),
    OutputArn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the output.' })]),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port to use when content is distributed to this output.' }),
      ]),
    ),
    Transport: Type.Optional(
      Type.Intersect([
        TransportSchema,
        Type.Any({
          description: 'Attributes related to the transport stream that are used in the output.',
        }),
      ]),
    ),
    VpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this output.',
        }),
      ]),
    ),
    BridgeArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the bridge that added this output.' }),
      ]),
    ),
    BridgePorts: Type.Optional(
      Type.Intersect([
        ListOfIntegerSchema,
        Type.Any({ description: 'The bridge output ports currently in use.' }),
      ]),
    ),
  },
  { description: 'The settings for an output.' },
)

export type Output = Static<typeof OutputSchema>

export const ListOfOutputSchema = Type.Array(OutputSchema)

export type ListOfOutput = Static<typeof ListOfOutputSchema>

export const AddFlowOutputsResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that these outputs were added to.' }),
    ]),
  ),
  Outputs: Type.Optional(
    Type.Intersect([
      ListOfOutputSchema,
      Type.Any({ description: 'The details of the newly added outputs.' }),
    ]),
  ),
})

export type AddFlowOutputsResponse = Static<typeof AddFlowOutputsResponseSchema>

export const InterfaceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the VPC interface.' }),
    ]),
  },
  {
    description:
      'The VPC interface that you want to designate where the media stream is coming from or going to.',
  },
)

export type InterfaceRequest = Static<typeof InterfaceRequestSchema>

export const DestinationConfigurationRequestSchema = Type.Object(
  {
    DestinationIp: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The IP address where you want MediaConnect to send contents of the media stream.',
      }),
    ]),
    DestinationPort: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The port that you want MediaConnect to use when it distributes the media stream to the output.',
      }),
    ]),
    Interface: Type.Intersect([
      InterfaceRequestSchema,
      Type.Any({
        description:
          'The VPC interface that you want to use for the media stream associated with the output.',
      }),
    ]),
  },
  {
    description:
      'The transport parameters that you want to associate with an outbound media stream.',
  },
)

export type DestinationConfigurationRequest = Static<typeof DestinationConfigurationRequestSchema>

export const ListOfDestinationConfigurationRequestSchema = Type.Array(
  DestinationConfigurationRequestSchema,
)

export type ListOfDestinationConfigurationRequest = Static<
  typeof ListOfDestinationConfigurationRequestSchema
>

export const EncodingParametersRequestSchema = Type.Object(
  {
    CompressionFactor: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
      }),
    ]),
    EncoderProfile: Type.Intersect([
      EncoderProfileSchema,
      Type.Any({
        description:
          'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, if at least one source on the flow uses the CDI protocol.',
      }),
    ]),
  },
  {
    description:
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  },
)

export type EncodingParametersRequest = Static<typeof EncodingParametersRequestSchema>

export const MediaStreamOutputConfigurationRequestSchema = Type.Object(
  {
    DestinationConfigurations: Type.Optional(
      Type.Intersect([
        ListOfDestinationConfigurationRequestSchema,
        Type.Any({
          description: 'The transport parameters that you want to associate with the media stream.',
        }),
      ]),
    ),
    EncodingName: Type.Intersect([
      EncodingNameSchema,
      Type.Any({
        description:
          'The format that will be used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
      }),
    ]),
    EncodingParameters: Type.Optional(
      Type.Intersect([
        EncodingParametersRequestSchema,
        Type.Any({
          description:
            'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
        }),
      ]),
    ),
    MediaStreamName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the media stream that is associated with the output.' }),
    ]),
  },
  {
    description:
      'The media stream that you want to associate with the output, and the parameters for that association.',
  },
)

export type MediaStreamOutputConfigurationRequest = Static<
  typeof MediaStreamOutputConfigurationRequestSchema
>

export const ListOfMediaStreamOutputConfigurationRequestSchema = Type.Array(
  MediaStreamOutputConfigurationRequestSchema,
)

export type ListOfMediaStreamOutputConfigurationRequest = Static<
  typeof ListOfMediaStreamOutputConfigurationRequestSchema
>

export const AddOutputRequestSchema = Type.Object(
  {
    CidrAllowList: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address from which video will be sent to output destinations.',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
        }),
      ]),
    ),
    MaxLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        }),
      ]),
    ),
    MediaStreamOutputConfigurations: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamOutputConfigurationRequestSchema,
        Type.Any({
          description:
            'The media streams that are associated with the output, and the parameters for those associations.',
        }),
      ]),
    ),
    MinLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the output. This value must be unique within the current flow.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port to use when content is distributed to this output.' }),
      ]),
    ),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The protocol to use for the output.' }),
    ]),
    RemoteId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The remote ID for the Zixi-pull output stream.' }),
      ]),
    ),
    SenderControlPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        }),
      ]),
    ),
    SmoothingLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
        }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        }),
      ]),
    ),
    VpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this output.',
        }),
      ]),
    ),
  },
  { description: 'The output that you want to add to this flow.' },
)

export type AddOutputRequest = Static<typeof AddOutputRequestSchema>

export const AddFlowOutputs420ExceptionSchema = Type.Any()

export type AddFlowOutputs420Exception = Static<typeof AddFlowOutputs420ExceptionSchema>

export const InputConfigurationSchema = Type.Object(
  {
    InputIp: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The IP address that the flow listens on for incoming content for a media stream.',
      }),
    ]),
    InputPort: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The port that the flow listens on for an incoming media stream.' }),
    ]),
    Interface: Type.Intersect([
      InterfaceSchema,
      Type.Any({ description: 'The VPC interface where the media stream comes in from.' }),
    ]),
  },
  { description: 'The transport parameters that are associated with an incoming media stream.' },
)

export type InputConfiguration = Static<typeof InputConfigurationSchema>

export const ListOfInputConfigurationSchema = Type.Array(InputConfigurationSchema)

export type ListOfInputConfiguration = Static<typeof ListOfInputConfigurationSchema>

export const MediaStreamSourceConfigurationSchema = Type.Object(
  {
    EncodingName: Type.Intersect([
      EncodingNameSchema,
      Type.Any({
        description:
          'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
      }),
    ]),
    InputConfigurations: Type.Optional(
      Type.Intersect([
        ListOfInputConfigurationSchema,
        Type.Any({
          description:
            'The transport parameters that are associated with an incoming media stream.',
        }),
      ]),
    ),
    MediaStreamName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the media stream.' }),
    ]),
  },
  {
    description:
      'The media stream that is associated with the source, and the parameters for that association.',
  },
)

export type MediaStreamSourceConfiguration = Static<typeof MediaStreamSourceConfigurationSchema>

export const ListOfMediaStreamSourceConfigurationSchema = Type.Array(
  MediaStreamSourceConfigurationSchema,
)

export type ListOfMediaStreamSourceConfiguration = Static<
  typeof ListOfMediaStreamSourceConfigurationSchema
>

export const GatewayBridgeSourceSchema = Type.Object(
  {
    BridgeArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the bridge feeding this flow.' }),
    ]),
    VpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this bridge source.',
        }),
      ]),
    ),
  },
  { description: 'The source configuration for cloud flows receiving a stream from a bridge.' },
)

export type GatewayBridgeSource = Static<typeof GatewayBridgeSourceSchema>

export const SourceSchema = Type.Object(
  {
    DataTransferSubscriberFeePercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
        }),
      ]),
    ),
    Decryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The type of encryption that is used on the content ingested from this source.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
        }),
      ]),
    ),
    EntitlementArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ARN of the entitlement that allows you to subscribe to content that comes from another AWS account. The entitlement is set by the content originator and the ARN is generated as part of the originator's flow.",
        }),
      ]),
    ),
    IngestIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address that the flow will be listening on for incoming content.',
        }),
      ]),
    ),
    IngestPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The port that the flow will be listening on for incoming content.',
        }),
      ]),
    ),
    MediaStreamSourceConfigurations: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamSourceConfigurationSchema,
        Type.Any({
          description:
            'The media streams that are associated with the source, and the parameters for those associations.',
        }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the source.' })]),
    SenderControlPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        }),
      ]),
    ),
    SenderIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the flow communicates with to initiate connection with the sender.',
        }),
      ]),
    ),
    SourceArn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the source.' })]),
    Transport: Type.Optional(
      Type.Intersect([
        TransportSchema,
        Type.Any({
          description: 'Attributes related to the transport stream that are used in the source.',
        }),
      ]),
    ),
    VpcInterfaceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the VPC interface that is used for this source.' }),
      ]),
    ),
    WhitelistCidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
      ]),
    ),
    GatewayBridgeSource: Type.Optional(
      Type.Intersect([
        GatewayBridgeSourceSchema,
        Type.Any({
          description: 'The source configuration for cloud flows receiving a stream from a bridge.',
        }),
      ]),
    ),
  },
  { description: 'The settings for the source of the flow.' },
)

export type Source = Static<typeof SourceSchema>

export const ListOfSourceSchema = Type.Array(SourceSchema)

export type ListOfSource = Static<typeof ListOfSourceSchema>

export const AddFlowSourcesResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that these sources were added to.' }),
    ]),
  ),
  Sources: Type.Optional(
    Type.Intersect([
      ListOfSourceSchema,
      Type.Any({ description: 'The details of the newly added sources.' }),
    ]),
  ),
})

export type AddFlowSourcesResponse = Static<typeof AddFlowSourcesResponseSchema>

export const InputConfigurationRequestSchema = Type.Object(
  {
    InputPort: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The port that you want the flow to listen on for an incoming media stream.',
      }),
    ]),
    Interface: Type.Intersect([
      InterfaceRequestSchema,
      Type.Any({
        description: 'The VPC interface that you want to use for the incoming media stream.',
      }),
    ]),
  },
  {
    description:
      'The transport parameters that you want to associate with an incoming media stream.',
  },
)

export type InputConfigurationRequest = Static<typeof InputConfigurationRequestSchema>

export const ListOfInputConfigurationRequestSchema = Type.Array(InputConfigurationRequestSchema)

export type ListOfInputConfigurationRequest = Static<typeof ListOfInputConfigurationRequestSchema>

export const MediaStreamSourceConfigurationRequestSchema = Type.Object(
  {
    EncodingName: Type.Intersect([
      EncodingNameSchema,
      Type.Any({
        description:
          'The format you want to use to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
      }),
    ]),
    InputConfigurations: Type.Optional(
      Type.Intersect([
        ListOfInputConfigurationRequestSchema,
        Type.Any({
          description: 'The transport parameters that you want to associate with the media stream.',
        }),
      ]),
    ),
    MediaStreamName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the media stream.' }),
    ]),
  },
  { description: 'The definition of a media stream that you want to associate with the source.' },
)

export type MediaStreamSourceConfigurationRequest = Static<
  typeof MediaStreamSourceConfigurationRequestSchema
>

export const ListOfMediaStreamSourceConfigurationRequestSchema = Type.Array(
  MediaStreamSourceConfigurationRequestSchema,
)

export type ListOfMediaStreamSourceConfigurationRequest = Static<
  typeof ListOfMediaStreamSourceConfigurationRequestSchema
>

export const SetGatewayBridgeSourceRequestSchema = Type.Object(
  {
    BridgeArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the bridge feeding this flow.' }),
    ]),
    VpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this bridge source.',
        }),
      ]),
    ),
  },
  { description: 'The source configuration for cloud flows receiving a stream from a bridge.' },
)

export type SetGatewayBridgeSourceRequest = Static<typeof SetGatewayBridgeSourceRequestSchema>

export const SetSourceRequestSchema = Type.Object(
  {
    Decryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
        }),
      ]),
    ),
    EntitlementArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
        }),
      ]),
    ),
    IngestPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The port that the flow will be listening on for incoming content.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
        }),
      ]),
    ),
    MaxLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        }),
      ]),
    ),
    MaxSyncBuffer: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the buffer (in milliseconds) to use to sync incoming source data.',
        }),
      ]),
    ),
    MediaStreamSourceConfigurations: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamSourceConfigurationRequestSchema,
        Type.Any({
          description:
            'The media streams that are associated with the source, and the parameters for those associations.',
        }),
      ]),
    ),
    MinLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the source.' })]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({ description: 'The protocol that is used by the source.' }),
      ]),
    ),
    SenderControlPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        }),
      ]),
    ),
    SenderIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the flow communicates with to initiate connection with the sender.',
        }),
      ]),
    ),
    SourceListenerAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Source IP or domain name for SRT-caller protocol.' }),
      ]),
    ),
    SourceListenerPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Source port for SRT-caller protocol.' }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        }),
      ]),
    ),
    VpcInterfaceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the VPC interface to use for this source.' }),
      ]),
    ),
    WhitelistCidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
      ]),
    ),
    GatewayBridgeSource: Type.Optional(
      Type.Intersect([
        SetGatewayBridgeSourceRequestSchema,
        Type.Any({
          description: 'The source configuration for cloud flows receiving a stream from a bridge.',
        }),
      ]),
    ),
  },
  { description: 'The settings for the source of the flow.' },
)

export type SetSourceRequest = Static<typeof SetSourceRequestSchema>

export const NetworkInterfaceTypeSchema = Type.Union([Type.Literal('ena'), Type.Literal('efa')])

export type NetworkInterfaceType = Static<typeof NetworkInterfaceTypeSchema>

export const VpcInterfaceSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Immutable and has to be a unique against other VpcInterfaces in this Flow.',
      }),
    ]),
    NetworkInterfaceIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description: "IDs of the network interfaces created in customer's account by MediaConnect.",
      }),
    ]),
    NetworkInterfaceType: Type.Intersect([
      NetworkInterfaceTypeSchema,
      Type.Any({ description: 'The type of network interface.' }),
    ]),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "Role Arn MediaConnect can assumes to create ENIs in customer's account",
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'Security Group IDs to be used on ENI.' }),
    ]),
    SubnetId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Subnet must be in the AZ of the Flow' }),
    ]),
  },
  { description: 'The settings for a VPC Source.' },
)

export type VpcInterface = Static<typeof VpcInterfaceSchema>

export const ListOfVpcInterfaceSchema = Type.Array(VpcInterfaceSchema)

export type ListOfVpcInterface = Static<typeof ListOfVpcInterfaceSchema>

export const AddFlowVpcInterfacesResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that these VPC interfaces were added to.' }),
    ]),
  ),
  VpcInterfaces: Type.Optional(
    Type.Intersect([
      ListOfVpcInterfaceSchema,
      Type.Any({ description: 'The details of the newly added VPC interfaces.' }),
    ]),
  ),
})

export type AddFlowVpcInterfacesResponse = Static<typeof AddFlowVpcInterfacesResponseSchema>

export const VpcInterfaceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the VPC Interface. This value must be unique within the current flow.',
      }),
    ]),
    NetworkInterfaceType: Type.Optional(
      Type.Intersect([
        NetworkInterfaceTypeSchema,
        Type.Any({
          description:
            'The type of network interface. If this value is not included in the request, MediaConnect uses ENA as the networkInterfaceType.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "Role Arn MediaConnect can assumes to create ENIs in customer's account",
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'Security Group IDs to be used on ENI.' }),
    ]),
    SubnetId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Subnet must be in the AZ of the Flow' }),
    ]),
  },
  { description: 'Desired VPC Interface for a Flow' },
)

export type VpcInterfaceRequest = Static<typeof VpcInterfaceRequestSchema>

export const MessageDetailSchema = Type.Object({
  Code: Type.Intersect([StringSchema, Type.Any({ description: 'The error code.' })]),
  Message: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        'The specific error message that MediaConnect returns to help you understand the reason that the request did not succeed.',
    }),
  ]),
  ResourceName: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the resource.' })]),
  ),
})

export type MessageDetail = Static<typeof MessageDetailSchema>

export const ListOfMessageDetailSchema = Type.Array(MessageDetailSchema)

export type ListOfMessageDetail = Static<typeof ListOfMessageDetailSchema>

export const BridgeStateSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('STANDBY'),
  Type.Literal('STARTING'),
  Type.Literal('DEPLOYING'),
  Type.Literal('ACTIVE'),
  Type.Literal('STOPPING'),
  Type.Literal('DELETING'),
  Type.Literal('DELETED'),
  Type.Literal('START_FAILED'),
  Type.Literal('START_PENDING'),
  Type.Literal('STOP_FAILED'),
  Type.Literal('UPDATING'),
])

export type BridgeState = Static<typeof BridgeStateSchema>

export const EgressGatewayBridgeSchema = Type.Object({
  InstanceId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the instance running this bridge.' }),
    ]),
  ),
  MaxBitrate: Type.Intersect([
    IntegerSchema,
    Type.Any({ description: 'The maximum expected bitrate (in bps) of the egress bridge.' }),
  ]),
})

export type EgressGatewayBridge = Static<typeof EgressGatewayBridgeSchema>

export const IngressGatewayBridgeSchema = Type.Object({
  InstanceId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the instance running this bridge.' }),
    ]),
  ),
  MaxBitrate: Type.Intersect([
    IntegerSchema,
    Type.Any({ description: 'The maximum expected bitrate (in bps) of the ingress bridge.' }),
  ]),
  MaxOutputs: Type.Intersect([
    IntegerSchema,
    Type.Any({ description: 'The maximum number of outputs on the ingress bridge.' }),
  ]),
})

export type IngressGatewayBridge = Static<typeof IngressGatewayBridgeSchema>

export const FailoverModeSchema = Type.Union([Type.Literal('MERGE'), Type.Literal('FAILOVER')])

export type FailoverMode = Static<typeof FailoverModeSchema>

export const SourcePrioritySchema = Type.Object(
  {
    PrimarySource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source you choose as the primary source for this flow.',
        }),
      ]),
    ),
  },
  {
    description:
      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
  },
)

export type SourcePriority = Static<typeof SourcePrioritySchema>

export const StateSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])

export type State = Static<typeof StateSchema>

export const FailoverConfigSchema = Type.Object(
  {
    FailoverMode: Type.Optional(
      Type.Intersect([
        FailoverModeSchema,
        Type.Any({
          description:
            'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
        }),
      ]),
    ),
    RecoveryWindow: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Search window time to look for dash-7 packets' }),
      ]),
    ),
    SourcePriority: Type.Optional(
      Type.Intersect([
        SourcePrioritySchema,
        Type.Any({
          description:
            'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([StateSchema, Type.Any()])),
  },
  { description: 'The settings for source failover.' },
)

export type FailoverConfig = Static<typeof FailoverConfigSchema>

export const BridgeSchema = Type.Object(
  {
    BridgeArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ]),
    BridgeMessages: Type.Optional(Type.Intersect([ListOfMessageDetailSchema, Type.Any()])),
    BridgeState: Type.Intersect([BridgeStateSchema, Type.Any()]),
    EgressGatewayBridge: Type.Optional(Type.Intersect([EgressGatewayBridgeSchema, Type.Any()])),
    IngressGatewayBridge: Type.Optional(Type.Intersect([IngressGatewayBridgeSchema, Type.Any()])),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the bridge.' })]),
    Outputs: Type.Optional(
      Type.Intersect([
        ListOfBridgeOutputSchema,
        Type.Any({ description: 'The outputs on this bridge.' }),
      ]),
    ),
    PlacementArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The placement Amazon Resource Number (ARN) of the bridge.' }),
    ]),
    SourceFailoverConfig: Type.Optional(Type.Intersect([FailoverConfigSchema, Type.Any()])),
    Sources: Type.Optional(
      Type.Intersect([
        ListOfBridgeSourceSchema,
        Type.Any({ description: 'The sources on this bridge.' }),
      ]),
    ),
  },
  {
    description:
      "A Bridge is the connection between your datacenter's Instances and the AWS cloud. A bridge can be used to send video from the AWS cloud to your datacenter or from your datacenter to the AWS cloud.",
  },
)

export type Bridge = Static<typeof BridgeSchema>

export const CreateBridgeResponseSchema = Type.Object({
  Bridge: Type.Optional(Type.Intersect([BridgeSchema, Type.Any()])),
})

export type CreateBridgeResponse = Static<typeof CreateBridgeResponseSchema>

export const CreateBridge420ExceptionSchema = Type.Any()

export type CreateBridge420Exception = Static<typeof CreateBridge420ExceptionSchema>

export const EntitlementStatusSchema = Type.Union([
  Type.Literal('ENABLED'),
  Type.Literal('DISABLED'),
])

export type EntitlementStatus = Static<typeof EntitlementStatusSchema>

export const EntitlementSchema = Type.Object(
  {
    DataTransferSubscriberFeePercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the entitlement.' }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The type of encryption that will be used on the output that is associated with this entitlement.',
        }),
      ]),
    ),
    EntitlementArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the entitlement.' }),
    ]),
    EntitlementStatus: Type.Optional(
      Type.Intersect([
        EntitlementStatusSchema,
        Type.Any({ description: 'An indication of whether the entitlement is enabled.' }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the entitlement.' })]),
    Subscribers: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
      }),
    ]),
  },
  { description: 'The settings for a flow entitlement.' },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const ListOfEntitlementSchema = Type.Array(EntitlementSchema)

export type ListOfEntitlement = Static<typeof ListOfEntitlementSchema>

export const StatusSchema = Type.Union([
  Type.Literal('STANDBY'),
  Type.Literal('ACTIVE'),
  Type.Literal('UPDATING'),
  Type.Literal('DELETING'),
  Type.Literal('STARTING'),
  Type.Literal('STOPPING'),
  Type.Literal('ERROR'),
])

export type Status = Static<typeof StatusSchema>

export const MaintenanceDaySchema = Type.Union([
  Type.Literal('Monday'),
  Type.Literal('Tuesday'),
  Type.Literal('Wednesday'),
  Type.Literal('Thursday'),
  Type.Literal('Friday'),
  Type.Literal('Saturday'),
  Type.Literal('Sunday'),
])

export type MaintenanceDay = Static<typeof MaintenanceDaySchema>

export const MaintenanceSchema = Type.Object(
  {
    MaintenanceDay: Type.Optional(
      Type.Intersect([
        MaintenanceDaySchema,
        Type.Any({
          description:
            'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
        }),
      ]),
    ),
    MaintenanceDeadline: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Maintenance has to be performed before this deadline in ISO UTC format. Example: 2021-01-30T08:30:00Z.',
        }),
      ]),
    ),
    MaintenanceScheduledDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
        }),
      ]),
    ),
    MaintenanceStartHour: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
        }),
      ]),
    ),
  },
  { description: 'The maintenance setting of a flow' },
)

export type Maintenance = Static<typeof MaintenanceSchema>

export const FlowSchema = Type.Object(
  {
    AvailabilityZone: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the flow. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
        }),
      ]),
    ),
    EgressIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address from which video will be sent to output destinations.',
        }),
      ]),
    ),
    Entitlements: Type.Intersect([
      ListOfEntitlementSchema,
      Type.Any({ description: 'The entitlements in this flow.' }),
    ]),
    FlowArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
    ]),
    MediaStreams: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamSchema,
        Type.Any({
          description:
            'The media streams that are associated with the flow. After you associate a media stream with a source, you can also associate it with outputs on the flow.',
        }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the flow.' })]),
    Outputs: Type.Intersect([
      ListOfOutputSchema,
      Type.Any({ description: 'The outputs in this flow.' }),
    ]),
    Source: Type.Intersect([SourceSchema, Type.Any()]),
    SourceFailoverConfig: Type.Optional(Type.Intersect([FailoverConfigSchema, Type.Any()])),
    Sources: Type.Optional(Type.Intersect([ListOfSourceSchema, Type.Any()])),
    Status: Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'The current status of the flow.' }),
    ]),
    VpcInterfaces: Type.Optional(
      Type.Intersect([
        ListOfVpcInterfaceSchema,
        Type.Any({ description: 'The VPC Interfaces for this flow.' }),
      ]),
    ),
    Maintenance: Type.Optional(Type.Intersect([MaintenanceSchema, Type.Any()])),
  },
  { description: 'The settings for a flow, including its source, outputs, and entitlements.' },
)

export type Flow = Static<typeof FlowSchema>

export const CreateFlowResponseSchema = Type.Object({
  Flow: Type.Optional(Type.Intersect([FlowSchema, Type.Any()])),
})

export type CreateFlowResponse = Static<typeof CreateFlowResponseSchema>

export const GrantEntitlementRequestSchema = Type.Object(
  {
    DataTransferSubscriberFeePercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'The type of encryption that will be used on the output that is associated with this entitlement. Allowable encryption types: static-key, speke.',
        }),
      ]),
    ),
    EntitlementStatus: Type.Optional(
      Type.Intersect([
        EntitlementStatusSchema,
        Type.Any({
          description:
            'An indication of whether the new entitlement should be enabled or disabled as soon as it is created. If you don’t specify the entitlementStatus field in your request, MediaConnect sets it to ENABLED.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the entitlement. This value must be unique within the current flow.',
        }),
      ]),
    ),
    Subscribers: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flows using your content as the source.',
      }),
    ]),
  },
  { description: 'The entitlements that you want to grant on a flow.' },
)

export type GrantEntitlementRequest = Static<typeof GrantEntitlementRequestSchema>

export const CreateFlow420ExceptionSchema = Type.Any()

export type CreateFlow420Exception = Static<typeof CreateFlow420ExceptionSchema>

export const GatewayStateSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('UPDATING'),
  Type.Literal('ERROR'),
  Type.Literal('DELETING'),
  Type.Literal('DELETED'),
])

export type GatewayState = Static<typeof GatewayStateSchema>

export const GatewayNetworkSchema = Type.Object(
  {
    CidrBlock: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A unique IP address range to use for this network. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the network. This name is used to reference the network and must be unique among networks in this gateway.',
      }),
    ]),
  },
  { description: 'The network settings for a gateway.' },
)

export type GatewayNetwork = Static<typeof GatewayNetworkSchema>

export const ListOfGatewayNetworkSchema = Type.Array(GatewayNetworkSchema)

export type ListOfGatewayNetwork = Static<typeof ListOfGatewayNetworkSchema>

export const GatewaySchema = Type.Object(
  {
    EgressCidrBlocks: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The range of IP addresses that contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      }),
    ]),
    GatewayArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ]),
    GatewayMessages: Type.Optional(Type.Intersect([ListOfMessageDetailSchema, Type.Any()])),
    GatewayState: Type.Optional(
      Type.Intersect([
        GatewayStateSchema,
        Type.Any({ description: 'The current status of the gateway.' }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the gateway. This name can not be modified after the gateway is created.',
      }),
    ]),
    Networks: Type.Intersect([
      ListOfGatewayNetworkSchema,
      Type.Any({ description: 'The list of networks in the gateway.' }),
    ]),
  },
  { description: 'The settings for a gateway, including its networks.' },
)

export type Gateway = Static<typeof GatewaySchema>

export const CreateGatewayResponseSchema = Type.Object({
  Gateway: Type.Optional(Type.Intersect([GatewaySchema, Type.Any()])),
})

export type CreateGatewayResponse = Static<typeof CreateGatewayResponseSchema>

export const CreateGateway420ExceptionSchema = Type.Any()

export type CreateGateway420Exception = Static<typeof CreateGateway420ExceptionSchema>

export const DeleteBridgeResponseSchema = Type.Object({
  BridgeArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the deleted bridge.' }),
    ]),
  ),
})

export type DeleteBridgeResponse = Static<typeof DeleteBridgeResponseSchema>

export const DeleteFlowResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that was deleted.' }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'The status of the flow when the DeleteFlow process begins.' }),
    ]),
  ),
})

export type DeleteFlowResponse = Static<typeof DeleteFlowResponseSchema>

export const DeleteGatewayResponseSchema = Type.Object({
  GatewayArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the gateway that was deleted.' }),
    ]),
  ),
})

export type DeleteGatewayResponse = Static<typeof DeleteGatewayResponseSchema>

export const InstanceStateSchema = Type.Union([
  Type.Literal('REGISTERING'),
  Type.Literal('ACTIVE'),
  Type.Literal('DEREGISTERING'),
  Type.Literal('DEREGISTERED'),
  Type.Literal('REGISTRATION_ERROR'),
  Type.Literal('DEREGISTRATION_ERROR'),
])

export type InstanceState = Static<typeof InstanceStateSchema>

export const DeregisterGatewayInstanceResponseSchema = Type.Object({
  GatewayInstanceArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    ]),
  ),
  InstanceState: Type.Optional(
    Type.Intersect([InstanceStateSchema, Type.Any({ description: 'The status of the instance.' })]),
  ),
})

export type DeregisterGatewayInstanceResponse = Static<
  typeof DeregisterGatewayInstanceResponseSchema
>

export const DescribeBridgeResponseSchema = Type.Object({
  Bridge: Type.Optional(Type.Intersect([BridgeSchema, Type.Any()])),
})

export type DescribeBridgeResponse = Static<typeof DescribeBridgeResponseSchema>

export const MessagesSchema = Type.Object(
  {
    Errors: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description: 'A list of errors that might have been generated from processes on this flow.',
      }),
    ]),
  },
  { description: 'Messages that provide the state of the flow.' },
)

export type Messages = Static<typeof MessagesSchema>

export const DescribeFlowResponseSchema = Type.Object({
  Flow: Type.Optional(Type.Intersect([FlowSchema, Type.Any()])),
  Messages: Type.Optional(Type.Intersect([MessagesSchema, Type.Any()])),
})

export type DescribeFlowResponse = Static<typeof DescribeFlowResponseSchema>

export const DescribeGatewayResponseSchema = Type.Object({
  Gateway: Type.Optional(Type.Intersect([GatewaySchema, Type.Any()])),
})

export type DescribeGatewayResponse = Static<typeof DescribeGatewayResponseSchema>

export const BridgePlacementSchema = Type.Union([Type.Literal('AVAILABLE'), Type.Literal('LOCKED')])

export type BridgePlacement = Static<typeof BridgePlacementSchema>

export const ConnectionStatusSchema = Type.Union([
  Type.Literal('CONNECTED'),
  Type.Literal('DISCONNECTED'),
])

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const GatewayInstanceSchema = Type.Object(
  {
    BridgePlacement: Type.Intersect([
      BridgePlacementSchema,
      Type.Any({
        description:
          'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
      }),
    ]),
    ConnectionStatus: Type.Intersect([
      ConnectionStatusSchema,
      Type.Any({ description: 'The connection state of the instance.' }),
    ]),
    GatewayArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    ]),
    GatewayInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ]),
    InstanceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The managed instance ID generated by the SSM install. This will begin with "mi-".',
      }),
    ]),
    InstanceMessages: Type.Optional(Type.Intersect([ListOfMessageDetailSchema, Type.Any()])),
    InstanceState: Type.Intersect([
      InstanceStateSchema,
      Type.Any({ description: 'The status of the instance.' }),
    ]),
    RunningBridgeCount: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The running bridge count.' }),
    ]),
  },
  { description: 'The settings for an instance in a gateway.' },
)

export type GatewayInstance = Static<typeof GatewayInstanceSchema>

export const DescribeGatewayInstanceResponseSchema = Type.Object({
  GatewayInstance: Type.Optional(Type.Intersect([GatewayInstanceSchema, Type.Any()])),
})

export type DescribeGatewayInstanceResponse = Static<typeof DescribeGatewayInstanceResponseSchema>

export const DurationUnitsSchema = Type.Literal('MONTHS')

export type DurationUnits = Static<typeof DurationUnitsSchema>

export const PriceUnitsSchema = Type.Literal('HOURLY')

export type PriceUnits = Static<typeof PriceUnitsSchema>

export const ResourceTypeSchema = Type.Literal('Mbps_Outbound_Bandwidth')

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceSpecificationSchema = Type.Object(
  {
    ReservedBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The amount of outbound bandwidth that is discounted in the offering.',
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of resource and the unit that is being billed for.' }),
    ]),
  },
  { description: 'A definition of what is being billed for, including the type and amount.' },
)

export type ResourceSpecification = Static<typeof ResourceSpecificationSchema>

export const OfferingSchema = Type.Object(
  {
    CurrencyCode: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of currency that is used for billing. The currencyCode used for all reservations is US dollars.',
      }),
    ]),
    Duration: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The length of time that your reservation would be active.' }),
    ]),
    DurationUnits: Type.Intersect([
      DurationUnitsSchema,
      Type.Any({ description: 'The unit of measurement for the duration of the offering.' }),
    ]),
    OfferingArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
      }),
    ]),
    OfferingDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description of the offering.' }),
    ]),
    PricePerUnit: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The cost of a single unit. This value, in combination with priceUnits, makes up the rate.',
      }),
    ]),
    PriceUnits: Type.Intersect([
      PriceUnitsSchema,
      Type.Any({
        description:
          'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate.',
      }),
    ]),
    ResourceSpecification: Type.Intersect([
      ResourceSpecificationSchema,
      Type.Any({
        description:
          'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering.',
      }),
    ]),
  },
  {
    description:
      'A savings plan that reserves a certain amount of outbound bandwidth usage at a discounted rate each month over a period of time.',
  },
)

export type Offering = Static<typeof OfferingSchema>

export const DescribeOfferingResponseSchema = Type.Object({
  Offering: Type.Optional(Type.Intersect([OfferingSchema, Type.Any()])),
})

export type DescribeOfferingResponse = Static<typeof DescribeOfferingResponseSchema>

export const ReservationStateSchema = Type.Union([
  Type.Literal('ACTIVE'),
  Type.Literal('EXPIRED'),
  Type.Literal('PROCESSING'),
  Type.Literal('CANCELED'),
])

export type ReservationState = Static<typeof ReservationStateSchema>

export const ReservationSchema = Type.Object(
  {
    CurrencyCode: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of currency that is used for billing. The currencyCode used for your reservation is US dollars.',
      }),
    ]),
    Duration: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The length of time that this reservation is active. MediaConnect defines this value in the offering.',
      }),
    ]),
    DurationUnits: Type.Intersect([
      DurationUnitsSchema,
      Type.Any({
        description:
          'The unit of measurement for the duration of the reservation. MediaConnect defines this value in the offering.',
      }),
    ]),
    End: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The day and time that this reservation expires. This value is calculated based on the start date and time that you set and the offering's duration.",
      }),
    ]),
    OfferingArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
      }),
    ]),
    OfferingDescription: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A description of the offering. MediaConnect defines this value in the offering.',
      }),
    ]),
    PricePerUnit: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The cost of a single unit. This value, in combination with priceUnits, makes up the rate. MediaConnect defines this value in the offering.',
      }),
    ]),
    PriceUnits: Type.Intersect([
      PriceUnitsSchema,
      Type.Any({
        description:
          'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate. MediaConnect defines this value in the offering.',
      }),
    ]),
    ReservationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that MediaConnect assigns to the reservation when you purchase an offering.',
      }),
    ]),
    ReservationName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name that you assigned to the reservation when you purchased the offering.',
      }),
    ]),
    ReservationState: Type.Intersect([
      ReservationStateSchema,
      Type.Any({ description: 'The status of your reservation.' }),
    ]),
    ResourceSpecification: Type.Intersect([
      ResourceSpecificationSchema,
      Type.Any({
        description:
          'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering. MediaConnect defines the values that make up the resourceSpecification in the offering.',
      }),
    ]),
    Start: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The day and time that the reservation becomes active. You set this value when you purchase the offering.',
      }),
    ]),
  },
  {
    description:
      'A pricing agreement for a discounted rate for a specific outbound bandwidth that your MediaConnect account will use each month over a specific time period. The discounted rate in the reservation applies to outbound bandwidth for all flows from your account until your account reaches the amount of bandwidth in your reservation. If you use more outbound bandwidth than the agreed upon amount in a single month, the overage is charged at the on-demand rate.',
  },
)

export type Reservation = Static<typeof ReservationSchema>

export const DescribeReservationResponseSchema = Type.Object({
  Reservation: Type.Optional(Type.Intersect([ReservationSchema, Type.Any()])),
})

export type DescribeReservationResponse = Static<typeof DescribeReservationResponseSchema>

export const GrantFlowEntitlementsResponseSchema = Type.Object({
  Entitlements: Type.Optional(
    Type.Intersect([
      ListOfEntitlementSchema,
      Type.Any({ description: 'The entitlements that were just granted.' }),
    ]),
  ),
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that these entitlements were granted to.' }),
    ]),
  ),
})

export type GrantFlowEntitlementsResponse = Static<typeof GrantFlowEntitlementsResponseSchema>

export const GrantFlowEntitlements420ExceptionSchema = Type.Any()

export type GrantFlowEntitlements420Exception = Static<
  typeof GrantFlowEntitlements420ExceptionSchema
>

export const ListedBridgeSchema = Type.Object(
  {
    BridgeArn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the bridge.' })]),
    BridgeState: Type.Intersect([BridgeStateSchema, Type.Any()]),
    BridgeType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The type of the bridge.' }),
    ]),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the bridge.' })]),
    PlacementArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the gateway associated with the bridge.' }),
    ]),
  },
  { description: 'Displays details of the selected bridge.' },
)

export type ListedBridge = Static<typeof ListedBridgeSchema>

export const ListOfListedBridgeSchema = Type.Array(ListedBridgeSchema)

export type ListOfListedBridge = Static<typeof ListOfListedBridgeSchema>

export const ListBridgesResponseSchema = Type.Object({
  Bridges: Type.Optional(
    Type.Intersect([
      ListOfListedBridgeSchema,
      Type.Any({ description: 'A list of bridge summaries.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListBridges request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListBridges request a second time and specify the NextToken value.',
      }),
    ]),
  ),
})

export type ListBridgesResponse = Static<typeof ListBridgesResponseSchema>

export const ListedEntitlementSchema = Type.Object(
  {
    DataTransferSubscriberFeePercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
        }),
      ]),
    ),
    EntitlementArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the entitlement.' }),
    ]),
    EntitlementName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the entitlement.' }),
    ]),
  },
  { description: 'An entitlement that has been granted to you from other AWS accounts.' },
)

export type ListedEntitlement = Static<typeof ListedEntitlementSchema>

export const ListOfListedEntitlementSchema = Type.Array(ListedEntitlementSchema)

export type ListOfListedEntitlement = Static<typeof ListOfListedEntitlementSchema>

export const ListEntitlementsResponseSchema = Type.Object({
  Entitlements: Type.Optional(
    Type.Intersect([
      ListOfListedEntitlementSchema,
      Type.Any({
        description:
          'A list of entitlements that have been granted to you from other AWS accounts.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListEntitlements request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListEntitlements request a second time and specify the NextToken value.',
      }),
    ]),
  ),
})

export type ListEntitlementsResponse = Static<typeof ListEntitlementsResponseSchema>

export const SourceTypeSchema = Type.Union([Type.Literal('OWNED'), Type.Literal('ENTITLED')])

export type SourceType = Static<typeof SourceTypeSchema>

export const ListedFlowSchema = Type.Object(
  {
    AvailabilityZone: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Availability Zone that the flow was created in.' }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description of the flow.' }),
    ]),
    FlowArn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the flow.' })]),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the flow.' })]),
    SourceType: Type.Intersect([
      SourceTypeSchema,
      Type.Any({
        description:
          'The type of source. This value is either owned (originated somewhere other than an AWS Elemental MediaConnect flow owned by another AWS account) or entitled (originated at an AWS Elemental MediaConnect flow owned by another AWS account).',
      }),
    ]),
    Status: Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'The current status of the flow.' }),
    ]),
    Maintenance: Type.Optional(Type.Intersect([MaintenanceSchema, Type.Any()])),
  },
  {
    description:
      'Provides a summary of a flow, including its ARN, Availability Zone, and source type.',
  },
)

export type ListedFlow = Static<typeof ListedFlowSchema>

export const ListOfListedFlowSchema = Type.Array(ListedFlowSchema)

export type ListOfListedFlow = Static<typeof ListOfListedFlowSchema>

export const ListFlowsResponseSchema = Type.Object({
  Flows: Type.Optional(
    Type.Intersect([
      ListOfListedFlowSchema,
      Type.Any({ description: 'A list of flow summaries.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListFlows request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows request a second time and specify the NextToken value.',
      }),
    ]),
  ),
})

export type ListFlowsResponse = Static<typeof ListFlowsResponseSchema>

export const ListedGatewayInstanceSchema = Type.Object(
  {
    GatewayArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ]),
    GatewayInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    ]),
    InstanceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The managed instance ID generated by the SSM install. This will begin with "mi-".',
      }),
    ]),
    InstanceState: Type.Optional(
      Type.Intersect([
        InstanceStateSchema,
        Type.Any({ description: 'The status of the instance.' }),
      ]),
    ),
  },
  { description: 'Provides a summary of an instance.' },
)

export type ListedGatewayInstance = Static<typeof ListedGatewayInstanceSchema>

export const ListOfListedGatewayInstanceSchema = Type.Array(ListedGatewayInstanceSchema)

export type ListOfListedGatewayInstance = Static<typeof ListOfListedGatewayInstanceSchema>

export const ListGatewayInstancesResponseSchema = Type.Object({
  Instances: Type.Optional(
    Type.Intersect([
      ListOfListedGatewayInstanceSchema,
      Type.Any({ description: 'A list of instance summaries.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListInstances request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListInstances request a second time and specify the NextToken value.',
      }),
    ]),
  ),
})

export type ListGatewayInstancesResponse = Static<typeof ListGatewayInstancesResponseSchema>

export const ListedGatewaySchema = Type.Object(
  {
    GatewayArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ]),
    GatewayState: Type.Intersect([GatewayStateSchema, Type.Any()]),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the gateway.' })]),
  },
  { description: 'Provides a summary of a gateway, including its name, ARN, and status.' },
)

export type ListedGateway = Static<typeof ListedGatewaySchema>

export const ListOfListedGatewaySchema = Type.Array(ListedGatewaySchema)

export type ListOfListedGateway = Static<typeof ListOfListedGatewaySchema>

export const ListGatewaysResponseSchema = Type.Object({
  Gateways: Type.Optional(
    Type.Intersect([
      ListOfListedGatewaySchema,
      Type.Any({ description: 'A list of gateway summaries.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListGateways request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListGateways request a second time and specify the NextToken value.',
      }),
    ]),
  ),
})

export type ListGatewaysResponse = Static<typeof ListGatewaysResponseSchema>

export const ListOfOfferingSchema = Type.Array(OfferingSchema)

export type ListOfOffering = Static<typeof ListOfOfferingSchema>

export const ListOfferingsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListOfferings request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value.',
      }),
    ]),
  ),
  Offerings: Type.Optional(
    Type.Intersect([
      ListOfOfferingSchema,
      Type.Any({
        description:
          'A list of offerings that are available to this account in the current AWS Region.',
      }),
    ]),
  ),
})

export type ListOfferingsResponse = Static<typeof ListOfferingsResponseSchema>

export const ListOfReservationSchema = Type.Array(ReservationSchema)

export type ListOfReservation = Static<typeof ListOfReservationSchema>

export const ListReservationsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The token that identifies which batch of results that you want to see. For example, you submit a ListReservations request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListReservations request a second time and specify the NextToken value.',
      }),
    ]),
  ),
  Reservations: Type.Optional(
    Type.Intersect([
      ListOfReservationSchema,
      Type.Any({
        description:
          'A list of all reservations that have been purchased by this account in the current AWS Region.',
      }),
    ]),
  ),
})

export type ListReservationsResponse = Static<typeof ListReservationsResponseSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema)

export type MapOfString = Static<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PurchaseOfferingResponseSchema = Type.Object({
  Reservation: Type.Optional(Type.Intersect([ReservationSchema, Type.Any()])),
})

export type PurchaseOfferingResponse = Static<typeof PurchaseOfferingResponseSchema>

export const RemoveBridgeOutputResponseSchema = Type.Object({
  BridgeArn: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  OutputName: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
})

export type RemoveBridgeOutputResponse = Static<typeof RemoveBridgeOutputResponseSchema>

export const RemoveBridgeSourceResponseSchema = Type.Object({
  BridgeArn: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  SourceName: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
})

export type RemoveBridgeSourceResponse = Static<typeof RemoveBridgeSourceResponseSchema>

export const RemoveFlowMediaStreamResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
    ]),
  ),
  MediaStreamName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the media stream that was removed.' }),
    ]),
  ),
})

export type RemoveFlowMediaStreamResponse = Static<typeof RemoveFlowMediaStreamResponseSchema>

export const RemoveFlowOutputResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ARN of the flow that is associated with the output you removed.',
      }),
    ]),
  ),
  OutputArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the output that was removed.' }),
    ]),
  ),
})

export type RemoveFlowOutputResponse = Static<typeof RemoveFlowOutputResponseSchema>

export const RemoveFlowSourceResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ARN of the flow that is associated with the source you removed.',
      }),
    ]),
  ),
  SourceArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the source that was removed.' }),
    ]),
  ),
})

export type RemoveFlowSourceResponse = Static<typeof RemoveFlowSourceResponseSchema>

export const RemoveFlowVpcInterfaceResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ARN of the flow that is associated with the VPC interface you removed.',
      }),
    ]),
  ),
  NonDeletedNetworkInterfaceIds: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'IDs of network interfaces associated with the removed VPC interface that Media Connect was unable to remove.',
      }),
    ]),
  ),
  VpcInterfaceName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the VPC interface that was removed.' }),
    ]),
  ),
})

export type RemoveFlowVpcInterfaceResponse = Static<typeof RemoveFlowVpcInterfaceResponseSchema>

export const RevokeFlowEntitlementResponseSchema = Type.Object({
  EntitlementArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the entitlement that was revoked.' }),
    ]),
  ),
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that the entitlement was revoked from.' }),
    ]),
  ),
})

export type RevokeFlowEntitlementResponse = Static<typeof RevokeFlowEntitlementResponseSchema>

export const StartFlowResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that you started.' }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'The status of the flow when the StartFlow process begins.' }),
    ]),
  ),
})

export type StartFlowResponse = Static<typeof StartFlowResponseSchema>

export const StopFlowResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that you stopped.' }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'The status of the flow when the StopFlow process begins.' }),
    ]),
  ),
})

export type StopFlowResponse = Static<typeof StopFlowResponseSchema>

export const UpdateBridgeResponseSchema = Type.Object({
  Bridge: Type.Optional(Type.Intersect([BridgeSchema, Type.Any()])),
})

export type UpdateBridgeResponse = Static<typeof UpdateBridgeResponseSchema>

export const UpdateBridgeOutputResponseSchema = Type.Object({
  BridgeArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ]),
  ),
  Output: Type.Optional(
    Type.Intersect([BridgeOutputSchema, Type.Any({ description: 'The output that you updated.' })]),
  ),
})

export type UpdateBridgeOutputResponse = Static<typeof UpdateBridgeOutputResponseSchema>

export const UpdateBridgeSourceResponseSchema = Type.Object({
  BridgeArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ]),
  ),
  Source: Type.Optional(Type.Intersect([BridgeSourceSchema, Type.Any()])),
})

export type UpdateBridgeSourceResponse = Static<typeof UpdateBridgeSourceResponseSchema>

export const DesiredStateSchema = Type.Union([
  Type.Literal('ACTIVE'),
  Type.Literal('STANDBY'),
  Type.Literal('DELETED'),
])

export type DesiredState = Static<typeof DesiredStateSchema>

export const UpdateBridgeStateResponseSchema = Type.Object({
  BridgeArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ]),
  ),
  DesiredState: Type.Optional(
    Type.Intersect([
      DesiredStateSchema,
      Type.Any({ description: 'The state of the bridge. ACTIVE or STANDBY.' }),
    ]),
  ),
})

export type UpdateBridgeStateResponse = Static<typeof UpdateBridgeStateResponseSchema>

export const UpdateFlowResponseSchema = Type.Object({
  Flow: Type.Optional(Type.Intersect([FlowSchema, Type.Any()])),
})

export type UpdateFlowResponse = Static<typeof UpdateFlowResponseSchema>

export const UpdateFlowEntitlementResponseSchema = Type.Object({
  Entitlement: Type.Optional(
    Type.Intersect([
      EntitlementSchema,
      Type.Any({ description: 'The new configuration of the entitlement that you updated.' }),
    ]),
  ),
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that this entitlement was granted on.' }),
    ]),
  ),
})

export type UpdateFlowEntitlementResponse = Static<typeof UpdateFlowEntitlementResponseSchema>

export const UpdateFlowMediaStreamResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN of the flow that is associated with the media stream that you updated.',
      }),
    ]),
  ),
  MediaStream: Type.Optional(
    Type.Intersect([
      MediaStreamSchema,
      Type.Any({ description: 'The media stream that you updated.' }),
    ]),
  ),
})

export type UpdateFlowMediaStreamResponse = Static<typeof UpdateFlowMediaStreamResponseSchema>

export const UpdateFlowOutputResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that is associated with the updated output.' }),
    ]),
  ),
  Output: Type.Optional(
    Type.Intersect([
      OutputSchema,
      Type.Any({ description: 'The new settings of the output that you updated.' }),
    ]),
  ),
})

export type UpdateFlowOutputResponse = Static<typeof UpdateFlowOutputResponseSchema>

export const UpdateFlowSourceResponseSchema = Type.Object({
  FlowArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the flow that you want to update.' }),
    ]),
  ),
  Source: Type.Optional(
    Type.Intersect([
      SourceSchema,
      Type.Any({ description: 'The settings for the source of the flow.' }),
    ]),
  ),
})

export type UpdateFlowSourceResponse = Static<typeof UpdateFlowSourceResponseSchema>

export const UpdateGatewayInstanceResponseSchema = Type.Object({
  BridgePlacement: Type.Optional(
    Type.Intersect([
      BridgePlacementSchema,
      Type.Any({
        description:
          'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
      }),
    ]),
  ),
  GatewayInstanceArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    ]),
  ),
})

export type UpdateGatewayInstanceResponse = Static<typeof UpdateGatewayInstanceResponseSchema>

export const ListOfAddBridgeOutputRequestSchema = Type.Array(AddBridgeOutputRequestSchema)

export type ListOfAddBridgeOutputRequest = Static<typeof ListOfAddBridgeOutputRequestSchema>

export const AddBridgeOutputsRequestSchema = Type.Object(
  {
    Outputs: Type.Intersect([
      ListOfAddBridgeOutputRequestSchema,
      Type.Any({ description: 'The outputs that you want to add to this bridge.' }),
    ]),
  },
  { description: 'A request to add outputs to the specified bridge.' },
)

export type AddBridgeOutputsRequest = Static<typeof AddBridgeOutputsRequestSchema>

export const ListOfAddBridgeSourceRequestSchema = Type.Array(AddBridgeSourceRequestSchema)

export type ListOfAddBridgeSourceRequest = Static<typeof ListOfAddBridgeSourceRequestSchema>

export const AddBridgeSourcesRequestSchema = Type.Object(
  {
    Sources: Type.Intersect([
      ListOfAddBridgeSourceRequestSchema,
      Type.Any({ description: 'The sources that you want to add to this bridge.' }),
    ]),
  },
  { description: 'A request to add sources to the specified bridge.' },
)

export type AddBridgeSourcesRequest = Static<typeof AddBridgeSourcesRequestSchema>

export const AddEgressGatewayBridgeRequestSchema = Type.Object({
  MaxBitrate: Type.Intersect([
    IntegerSchema,
    Type.Any({ description: 'The maximum expected bitrate (in bps).' }),
  ]),
})

export type AddEgressGatewayBridgeRequest = Static<typeof AddEgressGatewayBridgeRequestSchema>

export const ListOfAddMediaStreamRequestSchema = Type.Array(AddMediaStreamRequestSchema)

export type ListOfAddMediaStreamRequest = Static<typeof ListOfAddMediaStreamRequestSchema>

export const AddFlowMediaStreamsRequestSchema = Type.Object(
  {
    MediaStreams: Type.Intersect([
      ListOfAddMediaStreamRequestSchema,
      Type.Any({ description: 'The media streams that you want to add to the flow.' }),
    ]),
  },
  { description: 'A request to add media streams to the flow.' },
)

export type AddFlowMediaStreamsRequest = Static<typeof AddFlowMediaStreamsRequestSchema>

export const ListOfAddOutputRequestSchema = Type.Array(AddOutputRequestSchema)

export type ListOfAddOutputRequest = Static<typeof ListOfAddOutputRequestSchema>

export const AddFlowOutputsRequestSchema = Type.Object(
  {
    Outputs: Type.Intersect([
      ListOfAddOutputRequestSchema,
      Type.Any({ description: 'A list of outputs that you want to add.' }),
    ]),
  },
  { description: 'A request to add outputs to the specified flow.' },
)

export type AddFlowOutputsRequest = Static<typeof AddFlowOutputsRequestSchema>

export const ListOfSetSourceRequestSchema = Type.Array(SetSourceRequestSchema)

export type ListOfSetSourceRequest = Static<typeof ListOfSetSourceRequestSchema>

export const AddFlowSourcesRequestSchema = Type.Object(
  {
    Sources: Type.Intersect([
      ListOfSetSourceRequestSchema,
      Type.Any({ description: 'A list of sources that you want to add.' }),
    ]),
  },
  { description: 'A request to add sources to the flow.' },
)

export type AddFlowSourcesRequest = Static<typeof AddFlowSourcesRequestSchema>

export const ListOfVpcInterfaceRequestSchema = Type.Array(VpcInterfaceRequestSchema)

export type ListOfVpcInterfaceRequest = Static<typeof ListOfVpcInterfaceRequestSchema>

export const AddFlowVpcInterfacesRequestSchema = Type.Object(
  {
    VpcInterfaces: Type.Intersect([
      ListOfVpcInterfaceRequestSchema,
      Type.Any({ description: 'A list of VPC interfaces that you want to add.' }),
    ]),
  },
  { description: 'A request to add VPC interfaces to the flow.' },
)

export type AddFlowVpcInterfacesRequest = Static<typeof AddFlowVpcInterfacesRequestSchema>

export const AddIngressGatewayBridgeRequestSchema = Type.Object({
  MaxBitrate: Type.Intersect([
    IntegerSchema,
    Type.Any({ description: 'The maximum expected bitrate (in bps).' }),
  ]),
  MaxOutputs: Type.Intersect([
    IntegerSchema,
    Type.Any({ description: 'The maximum number of expected outputs.' }),
  ]),
})

export type AddIngressGatewayBridgeRequest = Static<typeof AddIngressGatewayBridgeRequestSchema>

export const AddMaintenanceSchema = Type.Object(
  {
    MaintenanceDay: Type.Intersect([
      MaintenanceDaySchema,
      Type.Any({
        description:
          'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
      }),
    ]),
    MaintenanceStartHour: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
      }),
    ]),
  },
  { description: 'Create maintenance setting for a flow' },
)

export type AddMaintenance = Static<typeof AddMaintenanceSchema>

export const CreateBridgeRequestSchema = Type.Object(
  {
    EgressGatewayBridge: Type.Optional(
      Type.Intersect([
        AddEgressGatewayBridgeRequestSchema,
        Type.Any({
          description:
            'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
        }),
      ]),
    ),
    IngressGatewayBridge: Type.Optional(
      Type.Intersect([
        AddIngressGatewayBridgeRequestSchema,
        Type.Any({
          description:
            'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the bridge. This name can not be modified after the bridge is created.',
      }),
    ]),
    Outputs: Type.Optional(
      Type.Intersect([
        ListOfAddBridgeOutputRequestSchema,
        Type.Any({ description: 'The outputs that you want to add to this bridge.' }),
      ]),
    ),
    PlacementArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The bridge placement Amazon Resource Number (ARN).' }),
    ]),
    SourceFailoverConfig: Type.Optional(
      Type.Intersect([
        FailoverConfigSchema,
        Type.Any({ description: 'The settings for source failover.' }),
      ]),
    ),
    Sources: Type.Intersect([
      ListOfAddBridgeSourceRequestSchema,
      Type.Any({ description: 'The sources that you want to add to this bridge.' }),
    ]),
  },
  { description: 'Creates a new bridge. The request must include one source.' },
)

export type CreateBridgeRequest = Static<typeof CreateBridgeRequestSchema>

export const ListOfGrantEntitlementRequestSchema = Type.Array(GrantEntitlementRequestSchema)

export type ListOfGrantEntitlementRequest = Static<typeof ListOfGrantEntitlementRequestSchema>

export const CreateFlowRequestSchema = Type.Object(
  {
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
        }),
      ]),
    ),
    Entitlements: Type.Optional(
      Type.Intersect([
        ListOfGrantEntitlementRequestSchema,
        Type.Any({ description: 'The entitlements that you want to grant on a flow.' }),
      ]),
    ),
    MediaStreams: Type.Optional(
      Type.Intersect([
        ListOfAddMediaStreamRequestSchema,
        Type.Any({
          description:
            'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
        }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the flow.' })]),
    Outputs: Type.Optional(
      Type.Intersect([
        ListOfAddOutputRequestSchema,
        Type.Any({ description: 'The outputs that you want to add to this flow.' }),
      ]),
    ),
    Source: Type.Optional(Type.Intersect([SetSourceRequestSchema, Type.Any()])),
    SourceFailoverConfig: Type.Optional(Type.Intersect([FailoverConfigSchema, Type.Any()])),
    Sources: Type.Optional(Type.Intersect([ListOfSetSourceRequestSchema, Type.Any()])),
    VpcInterfaces: Type.Optional(
      Type.Intersect([
        ListOfVpcInterfaceRequestSchema,
        Type.Any({ description: 'The VPC interfaces you want on the flow.' }),
      ]),
    ),
    Maintenance: Type.Optional(Type.Intersect([AddMaintenanceSchema, Type.Any()])),
  },
  {
    description:
      'Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).',
  },
)

export type CreateFlowRequest = Static<typeof CreateFlowRequestSchema>

export const CreateGatewayRequestSchema = Type.Object(
  {
    EgressCidrBlocks: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the gateway. This name can not be modified after the gateway is created.',
      }),
    ]),
    Networks: Type.Intersect([
      ListOfGatewayNetworkSchema,
      Type.Any({ description: 'The list of networks that you want to add.' }),
    ]),
  },
  {
    description: 'Creates a new gateway. The request must include at least one network (up to 4).',
  },
)

export type CreateGatewayRequest = Static<typeof CreateGatewayRequestSchema>

export const DeleteBridgeRequestSchema = Type.Object({})

export type DeleteBridgeRequest = Static<typeof DeleteBridgeRequestSchema>

export const DeleteFlowRequestSchema = Type.Object({})

export type DeleteFlowRequest = Static<typeof DeleteFlowRequestSchema>

export const DeleteGatewayRequestSchema = Type.Object({})

export type DeleteGatewayRequest = Static<typeof DeleteGatewayRequestSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const DeregisterGatewayInstanceRequestSchema = Type.Object({})

export type DeregisterGatewayInstanceRequest = Static<typeof DeregisterGatewayInstanceRequestSchema>

export const DescribeBridgeRequestSchema = Type.Object({})

export type DescribeBridgeRequest = Static<typeof DescribeBridgeRequestSchema>

export const DescribeFlowRequestSchema = Type.Object({})

export type DescribeFlowRequest = Static<typeof DescribeFlowRequestSchema>

export const DescribeGatewayInstanceRequestSchema = Type.Object({})

export type DescribeGatewayInstanceRequest = Static<typeof DescribeGatewayInstanceRequestSchema>

export const DescribeGatewayRequestSchema = Type.Object({})

export type DescribeGatewayRequest = Static<typeof DescribeGatewayRequestSchema>

export const DescribeOfferingRequestSchema = Type.Object({})

export type DescribeOfferingRequest = Static<typeof DescribeOfferingRequestSchema>

export const DescribeReservationRequestSchema = Type.Object({})

export type DescribeReservationRequest = Static<typeof DescribeReservationRequestSchema>

export const GrantFlowEntitlementsRequestSchema = Type.Object(
  {
    Entitlements: Type.Intersect([
      ListOfGrantEntitlementRequestSchema,
      Type.Any({ description: 'The list of entitlements that you want to grant.' }),
    ]),
  },
  { description: 'A request to grant entitlements on a flow.' },
)

export type GrantFlowEntitlementsRequest = Static<typeof GrantFlowEntitlementsRequestSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListBridgesRequestSchema = Type.Object({})

export type ListBridgesRequest = Static<typeof ListBridgesRequestSchema>

export const ListEntitlementsRequestSchema = Type.Object({})

export type ListEntitlementsRequest = Static<typeof ListEntitlementsRequestSchema>

export const ListFlowsRequestSchema = Type.Object({})

export type ListFlowsRequest = Static<typeof ListFlowsRequestSchema>

export const ListGatewayInstancesRequestSchema = Type.Object({})

export type ListGatewayInstancesRequest = Static<typeof ListGatewayInstancesRequestSchema>

export const ListGatewaysRequestSchema = Type.Object({})

export type ListGatewaysRequest = Static<typeof ListGatewaysRequestSchema>

export const ListOfferingsRequestSchema = Type.Object({})

export type ListOfferingsRequest = Static<typeof ListOfferingsRequestSchema>

export const ListReservationsRequestSchema = Type.Object({})

export type ListReservationsRequest = Static<typeof ListReservationsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PurchaseOfferingRequestSchema = Type.Object(
  {
    ReservationName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name that you want to use for the reservation.' }),
    ]),
    Start: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
      }),
    ]),
  },
  { description: 'A request to purchase a offering.' },
)

export type PurchaseOfferingRequest = Static<typeof PurchaseOfferingRequestSchema>

export const RemoveBridgeOutputRequestSchema = Type.Object({})

export type RemoveBridgeOutputRequest = Static<typeof RemoveBridgeOutputRequestSchema>

export const RemoveBridgeSourceRequestSchema = Type.Object({})

export type RemoveBridgeSourceRequest = Static<typeof RemoveBridgeSourceRequestSchema>

export const RemoveFlowMediaStreamRequestSchema = Type.Object({})

export type RemoveFlowMediaStreamRequest = Static<typeof RemoveFlowMediaStreamRequestSchema>

export const RemoveFlowOutputRequestSchema = Type.Object({})

export type RemoveFlowOutputRequest = Static<typeof RemoveFlowOutputRequestSchema>

export const RemoveFlowSourceRequestSchema = Type.Object({})

export type RemoveFlowSourceRequest = Static<typeof RemoveFlowSourceRequestSchema>

export const RemoveFlowVpcInterfaceRequestSchema = Type.Object({})

export type RemoveFlowVpcInterfaceRequest = Static<typeof RemoveFlowVpcInterfaceRequestSchema>

export const RevokeFlowEntitlementRequestSchema = Type.Object({})

export type RevokeFlowEntitlementRequest = Static<typeof RevokeFlowEntitlementRequestSchema>

export const StartFlowRequestSchema = Type.Object({})

export type StartFlowRequest = Static<typeof StartFlowRequestSchema>

export const StopFlowRequestSchema = Type.Object({})

export type StopFlowRequest = Static<typeof StopFlowRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ]),
  },
  {
    description:
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateBridgeFlowSourceRequestSchema = Type.Object(
  {
    FlowArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the cloud flow to use as a source of this bridge.' }),
      ]),
    ),
    FlowVpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this source.',
        }),
      ]),
    ),
  },
  { description: 'Update the flow source of the bridge.' },
)

export type UpdateBridgeFlowSourceRequest = Static<typeof UpdateBridgeFlowSourceRequestSchema>

export const UpdateBridgeNetworkOutputRequestSchema = Type.Object(
  {
    IpAddress: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The network output IP Address.' })]),
    ),
    NetworkName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The network output's gateway network name." }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The network output port.' })]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([ProtocolSchema, Type.Any({ description: 'The network output protocol.' })]),
    ),
    Ttl: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The network output TTL.' })]),
    ),
  },
  { description: 'Update an existing network output.' },
)

export type UpdateBridgeNetworkOutputRequest = Static<typeof UpdateBridgeNetworkOutputRequestSchema>

export const UpdateBridgeNetworkSourceRequestSchema = Type.Object(
  {
    MulticastIp: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The network source multicast IP.' })]),
    ),
    NetworkName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The network source's gateway network name." }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The network source port.' })]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([ProtocolSchema, Type.Any({ description: 'The network source protocol.' })]),
    ),
  },
  { description: 'Update the network source of the bridge.' },
)

export type UpdateBridgeNetworkSourceRequest = Static<typeof UpdateBridgeNetworkSourceRequestSchema>

export const UpdateBridgeOutputRequestSchema = Type.Object(
  {
    NetworkOutput: Type.Optional(
      Type.Intersect([UpdateBridgeNetworkOutputRequestSchema, Type.Any()]),
    ),
  },
  { description: 'The fields that you want to update in the bridge output.' },
)

export type UpdateBridgeOutputRequest = Static<typeof UpdateBridgeOutputRequestSchema>

export const UpdateEgressGatewayBridgeRequestSchema = Type.Object({
  MaxBitrate: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Update an existing egress-type bridge.' }),
    ]),
  ),
})

export type UpdateEgressGatewayBridgeRequest = Static<typeof UpdateEgressGatewayBridgeRequestSchema>

export const UpdateIngressGatewayBridgeRequestSchema = Type.Object({
  MaxBitrate: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum expected bitrate (in bps).' }),
    ]),
  ),
  MaxOutputs: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of expected outputs.' }),
    ]),
  ),
})

export type UpdateIngressGatewayBridgeRequest = Static<
  typeof UpdateIngressGatewayBridgeRequestSchema
>

export const UpdateFailoverConfigSchema = Type.Object(
  {
    FailoverMode: Type.Optional(
      Type.Intersect([
        FailoverModeSchema,
        Type.Any({
          description:
            'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
        }),
      ]),
    ),
    RecoveryWindow: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Recovery window time to look for dash-7 packets' }),
      ]),
    ),
    SourcePriority: Type.Optional(
      Type.Intersect([
        SourcePrioritySchema,
        Type.Any({
          description:
            'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([StateSchema, Type.Any()])),
  },
  { description: 'The settings for source failover.' },
)

export type UpdateFailoverConfig = Static<typeof UpdateFailoverConfigSchema>

export const UpdateBridgeRequestSchema = Type.Object(
  {
    EgressGatewayBridge: Type.Optional(
      Type.Intersect([UpdateEgressGatewayBridgeRequestSchema, Type.Any()]),
    ),
    IngressGatewayBridge: Type.Optional(
      Type.Intersect([UpdateIngressGatewayBridgeRequestSchema, Type.Any()]),
    ),
    SourceFailoverConfig: Type.Optional(Type.Intersect([UpdateFailoverConfigSchema, Type.Any()])),
  },
  { description: 'A request to update the bridge.' },
)

export type UpdateBridgeRequest = Static<typeof UpdateBridgeRequestSchema>

export const UpdateBridgeSourceRequestSchema = Type.Object(
  {
    FlowSource: Type.Optional(Type.Intersect([UpdateBridgeFlowSourceRequestSchema, Type.Any()])),
    NetworkSource: Type.Optional(
      Type.Intersect([UpdateBridgeNetworkSourceRequestSchema, Type.Any()]),
    ),
  },
  { description: 'The fields that you want to update in the bridge source.' },
)

export type UpdateBridgeSourceRequest = Static<typeof UpdateBridgeSourceRequestSchema>

export const UpdateBridgeStateRequestSchema = Type.Object(
  { DesiredState: Type.Intersect([DesiredStateSchema, Type.Any()]) },
  { description: 'A request to update the bridge state.' },
)

export type UpdateBridgeStateRequest = Static<typeof UpdateBridgeStateRequestSchema>

export const UpdateEncryptionSchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        AlgorithmSchema,
        Type.Any({
          description:
            'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
        }),
      ]),
    ),
    ConstantInitializationVector: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
        }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
    KeyType: Type.Optional(
      Type.Intersect([
        KeyTypeSchema,
        Type.Any({
          description:
            'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
        }),
      ]),
    ),
    SecretArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
        }),
      ]),
    ),
  },
  { description: 'Information about the encryption of the flow.' },
)

export type UpdateEncryption = Static<typeof UpdateEncryptionSchema>

export const UpdateFlowEntitlementRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
        }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        UpdateEncryptionSchema,
        Type.Any({
          description:
            'The type of encryption that will be used on the output associated with this entitlement. Allowable encryption types: static-key, speke.',
        }),
      ]),
    ),
    EntitlementStatus: Type.Optional(
      Type.Intersect([
        EntitlementStatusSchema,
        Type.Any({
          description:
            'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
        }),
      ]),
    ),
    Subscribers: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
        }),
      ]),
    ),
  },
  { description: 'The entitlement fields that you want to update.' },
)

export type UpdateFlowEntitlementRequest = Static<typeof UpdateFlowEntitlementRequestSchema>

export const UpdateFlowMediaStreamRequestSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        MediaStreamAttributesRequestSchema,
        Type.Any({ description: 'The attributes that you want to assign to the media stream.' }),
      ]),
    ),
    ClockRate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Description' })]),
    ),
    MediaStreamType: Type.Optional(
      Type.Intersect([
        MediaStreamTypeSchema,
        Type.Any({ description: 'The type of media stream.' }),
      ]),
    ),
    VideoFormat: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The resolution of the video.' })]),
    ),
  },
  { description: 'The fields that you want to update in the media stream.' },
)

export type UpdateFlowMediaStreamRequest = Static<typeof UpdateFlowMediaStreamRequestSchema>

export const UpdateFlowOutputRequestSchema = Type.Object(
  {
    CidrAllowList: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IP address where you want to send the output.' }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        UpdateEncryptionSchema,
        Type.Any({
          description:
            'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
        }),
      ]),
    ),
    MaxLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        }),
      ]),
    ),
    MediaStreamOutputConfigurations: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamOutputConfigurationRequestSchema,
        Type.Any({
          description:
            'The media streams that are associated with the output, and the parameters for those associations.',
        }),
      ]),
    ),
    MinLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port to use when content is distributed to this output.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({ description: 'The protocol to use for the output.' }),
      ]),
    ),
    RemoteId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The remote ID for the Zixi-pull stream.' }),
      ]),
    ),
    SenderControlPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        }),
      ]),
    ),
    SenderIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the flow communicates with to initiate connection with the sender.',
        }),
      ]),
    ),
    SmoothingLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
        }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        }),
      ]),
    ),
    VpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this output.',
        }),
      ]),
    ),
  },
  { description: 'The fields that you want to update in the output.' },
)

export type UpdateFlowOutputRequest = Static<typeof UpdateFlowOutputRequestSchema>

export const UpdateMaintenanceSchema = Type.Object(
  {
    MaintenanceDay: Type.Optional(
      Type.Intersect([
        MaintenanceDaySchema,
        Type.Any({
          description:
            'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
        }),
      ]),
    ),
    MaintenanceScheduledDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
        }),
      ]),
    ),
    MaintenanceStartHour: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
        }),
      ]),
    ),
  },
  { description: 'Update maintenance setting for a flow' },
)

export type UpdateMaintenance = Static<typeof UpdateMaintenanceSchema>

export const UpdateFlowRequestSchema = Type.Object(
  {
    SourceFailoverConfig: Type.Optional(Type.Intersect([UpdateFailoverConfigSchema, Type.Any()])),
    Maintenance: Type.Optional(Type.Intersect([UpdateMaintenanceSchema, Type.Any()])),
  },
  { description: 'A request to update flow.' },
)

export type UpdateFlowRequest = Static<typeof UpdateFlowRequestSchema>

export const UpdateGatewayBridgeSourceRequestSchema = Type.Object(
  {
    BridgeArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the bridge feeding this flow.' }),
      ]),
    ),
    VpcInterfaceAttachment: Type.Optional(
      Type.Intersect([
        VpcInterfaceAttachmentSchema,
        Type.Any({
          description: 'The name of the VPC interface attachment to use for this bridge source.',
        }),
      ]),
    ),
  },
  { description: 'The source configuration for cloud flows receiving a stream from a bridge.' },
)

export type UpdateGatewayBridgeSourceRequest = Static<typeof UpdateGatewayBridgeSourceRequestSchema>

export const UpdateFlowSourceRequestSchema = Type.Object(
  {
    Decryption: Type.Optional(
      Type.Intersect([
        UpdateEncryptionSchema,
        Type.Any({
          description:
            'The type of encryption used on the content ingested from this source. Allowable encryption types: static-key.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
        }),
      ]),
    ),
    EntitlementArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
        }),
      ]),
    ),
    IngestPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The port that the flow will be listening on for incoming content.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
        }),
      ]),
    ),
    MaxLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        }),
      ]),
    ),
    MaxSyncBuffer: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the buffer (in milliseconds) to use to sync incoming source data.',
        }),
      ]),
    ),
    MediaStreamSourceConfigurations: Type.Optional(
      Type.Intersect([
        ListOfMediaStreamSourceConfigurationRequestSchema,
        Type.Any({
          description:
            'The media streams that are associated with the source, and the parameters for those associations.',
        }),
      ]),
    ),
    MinLatency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({ description: 'The protocol that is used by the source.' }),
      ]),
    ),
    SenderControlPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        }),
      ]),
    ),
    SenderIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the flow communicates with to initiate connection with the sender.',
        }),
      ]),
    ),
    SourceListenerAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Source IP or domain name for SRT-caller protocol.' }),
      ]),
    ),
    SourceListenerPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Source port for SRT-caller protocol.' }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        }),
      ]),
    ),
    VpcInterfaceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the VPC interface to use for this source.' }),
      ]),
    ),
    WhitelistCidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
      ]),
    ),
    GatewayBridgeSource: Type.Optional(
      Type.Intersect([
        UpdateGatewayBridgeSourceRequestSchema,
        Type.Any({
          description: 'The source configuration for cloud flows receiving a stream from a bridge.',
        }),
      ]),
    ),
  },
  { description: 'A request to update the source of a flow.' },
)

export type UpdateFlowSourceRequest = Static<typeof UpdateFlowSourceRequestSchema>

export const UpdateGatewayInstanceRequestSchema = Type.Object(
  {
    BridgePlacement: Type.Optional(
      Type.Intersect([
        BridgePlacementSchema,
        Type.Any({
          description:
            'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
        }),
      ]),
    ),
  },
  { description: 'A request to update gateway instance state.' },
)

export type UpdateGatewayInstanceRequest = Static<typeof UpdateGatewayInstanceRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
