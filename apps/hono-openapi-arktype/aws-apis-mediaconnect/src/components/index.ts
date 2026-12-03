import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string').configure({ ref: '__string' })

export type String = typeof StringSchema.infer

export const BridgeFlowOutputSchema = type({
  FlowArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the cloud flow.'),
  ),
  FlowSourceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the flow source.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe("The name of the bridge's output.")),
})
  .describe('The output of the bridge. A flow output is delivered to the AWS cloud.')
  .configure({ ref: 'BridgeFlowOutput' })

export type BridgeFlowOutput = typeof BridgeFlowOutputSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: '__integer' })

export type Integer = typeof IntegerSchema.infer

export const ProtocolSchema = type(
  "'zixi-push' | 'rtp-fec' | 'rtp' | 'zixi-pull' | 'rist' | 'st2110-jpegxs' | 'cdi' | 'srt-listener' | 'srt-caller' | 'fujitsu-qos' | 'udp'",
).configure({ ref: 'Protocol' })

export type Protocol = typeof ProtocolSchema.infer

export const BridgeNetworkOutputSchema = type({
  IpAddress: type(StringSchema).and(type('unknown').describe('The network output IP Address.')),
  Name: type(StringSchema).and(type('unknown').describe('The network output name.')),
  NetworkName: type(StringSchema).and(
    type('unknown').describe("The network output's gateway network name."),
  ),
  Port: type(IntegerSchema).and(type('unknown').describe('The network output port.')),
  Protocol: type(ProtocolSchema).and(type('unknown').describe('The network output protocol.')),
  Ttl: type(IntegerSchema).and(type('unknown').describe('The network output TTL.')),
})
  .describe('The output of the bridge. A network output is delivered to your premises.')
  .configure({ ref: 'BridgeNetworkOutput' })

export type BridgeNetworkOutput = typeof BridgeNetworkOutputSchema.infer

export const BridgeOutputSchema = type({
  'FlowOutput?': type(BridgeFlowOutputSchema).and('unknown'),
  'NetworkOutput?': type(BridgeNetworkOutputSchema).and('unknown'),
})
  .describe('The output of the bridge.')
  .configure({ ref: 'BridgeOutput' })

export type BridgeOutput = typeof BridgeOutputSchema.infer

export const ListOfBridgeOutputSchema = type(BridgeOutputSchema)
  .array()
  .configure({ ref: '__listOfBridgeOutput' })

export type ListOfBridgeOutput = typeof ListOfBridgeOutputSchema.infer

export const AddBridgeOutputsResponseSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the bridge.'),
  ),
  'Outputs?': type(ListOfBridgeOutputSchema).and(
    type('unknown').describe('The outputs that you added to this bridge.'),
  ),
}).configure({ ref: 'AddBridgeOutputsResponse' })

export type AddBridgeOutputsResponse = typeof AddBridgeOutputsResponseSchema.infer

export const AddBridgeNetworkOutputRequestSchema = type({
  IpAddress: type(StringSchema).and(type('unknown').describe('The network output IP Address.')),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The network output name. This name is used to reference the output and must be unique among outputs in this bridge.',
    ),
  ),
  NetworkName: type(StringSchema).and(
    type('unknown').describe("The network output's gateway network name."),
  ),
  Port: type(IntegerSchema).and(type('unknown').describe('The network output port.')),
  Protocol: type(ProtocolSchema).and(type('unknown').describe('The network output protocol.')),
  Ttl: type(IntegerSchema).and(type('unknown').describe('The network output TTL.')),
})
  .describe('Add a network output to an existing bridge.')
  .configure({ ref: 'AddBridgeNetworkOutputRequest' })

export type AddBridgeNetworkOutputRequest = typeof AddBridgeNetworkOutputRequestSchema.infer

export const AddBridgeOutputRequestSchema = type({
  'NetworkOutput?': type(AddBridgeNetworkOutputRequestSchema).and('unknown'),
})
  .describe('Add an output to a bridge.')
  .configure({ ref: 'AddBridgeOutputRequest' })

export type AddBridgeOutputRequest = typeof AddBridgeOutputRequestSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServerErrorException',
})

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown').configure({ ref: 'ForbiddenException' })

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown').configure({ ref: 'NotFoundException' })

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const VpcInterfaceAttachmentSchema = type({
  'VpcInterfaceName?': type(StringSchema).and(
    type('unknown').describe('The name of the VPC interface to use for this resource.'),
  ),
})
  .describe('The settings for attaching a VPC interface to an resource.')
  .configure({ ref: 'VpcInterfaceAttachment' })

export type VpcInterfaceAttachment = typeof VpcInterfaceAttachmentSchema.infer

export const BridgeFlowSourceSchema = type({
  FlowArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the cloud flow used as a source of this bridge.'),
  ),
  'FlowVpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe('The name of the VPC interface attachment to use for this source.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the flow source.')),
  'OutputArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the output.'),
  ),
})
  .describe(
    'The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.',
  )
  .configure({ ref: 'BridgeFlowSource' })

export type BridgeFlowSource = typeof BridgeFlowSourceSchema.infer

export const BridgeNetworkSourceSchema = type({
  MulticastIp: type(StringSchema).and(type('unknown').describe('The network source multicast IP.')),
  Name: type(StringSchema).and(type('unknown').describe('The name of the network source.')),
  NetworkName: type(StringSchema).and(
    type('unknown').describe("The network source's gateway network name."),
  ),
  Port: type(IntegerSchema).and(type('unknown').describe('The network source port.')),
  Protocol: type(ProtocolSchema).and(type('unknown').describe('The network source protocol.')),
})
  .describe('The source of the bridge. A network source originates at your premises.')
  .configure({ ref: 'BridgeNetworkSource' })

export type BridgeNetworkSource = typeof BridgeNetworkSourceSchema.infer

export const BridgeSourceSchema = type({
  'FlowSource?': type(BridgeFlowSourceSchema).and('unknown'),
  'NetworkSource?': type(BridgeNetworkSourceSchema).and('unknown'),
})
  .describe("The bridge's source.")
  .configure({ ref: 'BridgeSource' })

export type BridgeSource = typeof BridgeSourceSchema.infer

export const ListOfBridgeSourceSchema = type(BridgeSourceSchema)
  .array()
  .configure({ ref: '__listOfBridgeSource' })

export type ListOfBridgeSource = typeof ListOfBridgeSourceSchema.infer

export const AddBridgeSourcesResponseSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the bridge.'),
  ),
  'Sources?': type(ListOfBridgeSourceSchema).and(
    type('unknown').describe('The sources that you added to this bridge.'),
  ),
}).configure({ ref: 'AddBridgeSourcesResponse' })

export type AddBridgeSourcesResponse = typeof AddBridgeSourcesResponseSchema.infer

export const AddBridgeFlowSourceRequestSchema = type({
  FlowArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the cloud flow to use as a source of this bridge.',
    ),
  ),
  'FlowVpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe('The name of the VPC interface attachment to use for this source.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the flow source. This name is used to reference the source and must be unique among sources in this bridge.',
    ),
  ),
})
  .describe('Add a flow source to an existing bridge.')
  .configure({ ref: 'AddBridgeFlowSourceRequest' })

export type AddBridgeFlowSourceRequest = typeof AddBridgeFlowSourceRequestSchema.infer

export const AddBridgeNetworkSourceRequestSchema = type({
  MulticastIp: type(StringSchema).and(type('unknown').describe('The network source multicast IP.')),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the network source. This name is used to reference the source and must be unique among sources in this bridge.',
    ),
  ),
  NetworkName: type(StringSchema).and(
    type('unknown').describe("The network source's gateway network name."),
  ),
  Port: type(IntegerSchema).and(type('unknown').describe('The network source port.')),
  Protocol: type(ProtocolSchema).and(type('unknown').describe('The network source protocol.')),
})
  .describe('Add a network source to an existing bridge.')
  .configure({ ref: 'AddBridgeNetworkSourceRequest' })

export type AddBridgeNetworkSourceRequest = typeof AddBridgeNetworkSourceRequestSchema.infer

export const AddBridgeSourceRequestSchema = type({
  'FlowSource?': type(AddBridgeFlowSourceRequestSchema).and('unknown'),
  'NetworkSource?': type(AddBridgeNetworkSourceRequestSchema).and('unknown'),
})
  .describe('Add a source to an existing bridge.')
  .configure({ ref: 'AddBridgeSourceRequest' })

export type AddBridgeSourceRequest = typeof AddBridgeSourceRequestSchema.infer

export const ColorimetrySchema = type(
  "'BT601' | 'BT709' | 'BT2020' | 'BT2100' | 'ST2065-1' | 'ST2065-3' | 'XYZ'",
).configure({ ref: 'Colorimetry' })

export type Colorimetry = typeof ColorimetrySchema.infer

export const RangeSchema = type("'NARROW' | 'FULL' | 'FULLPROTECT'").configure({ ref: 'Range' })

export type Range = typeof RangeSchema.infer

export const ScanModeSchema = type(
  "'progressive' | 'interlace' | 'progressive-segmented-frame'",
).configure({ ref: 'ScanMode' })

export type ScanMode = typeof ScanModeSchema.infer

export const TcsSchema = type(
  "'SDR' | 'PQ' | 'HLG' | 'LINEAR' | 'BT2100LINPQ' | 'BT2100LINHLG' | 'ST2065-1' | 'ST428-1' | 'DENSITY'",
).configure({ ref: 'Tcs' })

export type Tcs = typeof TcsSchema.infer

export const FmtpSchema = type({
  'ChannelOrder?': type(StringSchema).and(
    type('unknown').describe('The format of the audio channel.'),
  ),
  'Colorimetry?': type(ColorimetrySchema).and(
    type('unknown').describe('The format that is used for the representation of color.'),
  ),
  'ExactFramerate?': type(StringSchema).and(
    type('unknown').describe(
      'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
    ),
  ),
  'Par?': type(StringSchema).and(
    type('unknown').describe('The pixel aspect ratio (PAR) of the video.'),
  ),
  'Range?': type(RangeSchema).and(type('unknown').describe('The encoding range of the video.')),
  'ScanMode?': type(ScanModeSchema).and(
    type('unknown').describe(
      'The type of compression that was used to smooth the video’s appearance',
    ),
  ),
  'Tcs?': type(TcsSchema).and(
    type('unknown').describe('The transfer characteristic system (TCS) that is used in the video.'),
  ),
})
  .describe('FMTP')
  .configure({ ref: 'Fmtp' })

export type Fmtp = typeof FmtpSchema.infer

export const MediaStreamAttributesSchema = type({
  Fmtp: type(FmtpSchema).and(
    type('unknown').describe('A set of parameters that define the media stream.'),
  ),
  'Lang?': type(StringSchema).and(
    type('unknown').describe('The audio language, in a format that is recognized by the receiver.'),
  ),
})
  .describe('Attributes that are related to the media stream.')
  .configure({ ref: 'MediaStreamAttributes' })

export type MediaStreamAttributes = typeof MediaStreamAttributesSchema.infer

export const MediaStreamTypeSchema = type("'video' | 'audio' | 'ancillary-data'").configure({
  ref: 'MediaStreamType',
})

export type MediaStreamType = typeof MediaStreamTypeSchema.infer

export const MediaStreamSchema = type({
  'Attributes?': type(MediaStreamAttributesSchema).and(
    type('unknown').describe('Attributes that are related to the media stream.'),
  ),
  'ClockRate?': type(IntegerSchema).and(
    type('unknown').describe('The sample rate for the stream. This value is measured in Hz.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description that can help you quickly identify what your media stream is used for.',
    ),
  ),
  Fmt: type(IntegerSchema).and(
    type('unknown').describe(
      'The format type number (sometimes referred to as RTP payload type) of the media stream. MediaConnect assigns this value to the media stream. For ST 2110 JPEG XS outputs, you need to provide this value to the receiver.',
    ),
  ),
  MediaStreamId: type(IntegerSchema).and(
    type('unknown').describe('A unique identifier for the media stream.'),
  ),
  MediaStreamName: type(StringSchema).and(
    type('unknown').describe('A name that helps you distinguish one media stream from another.'),
  ),
  MediaStreamType: type(MediaStreamTypeSchema).and(
    type('unknown').describe('The type of media stream.'),
  ),
  'VideoFormat?': type(StringSchema).and(type('unknown').describe('The resolution of the video.')),
})
  .describe(
    'A single track or stream of media that contains video, audio, or ancillary data. After you add a media stream to a flow, you can associate it with sources and outputs on that flow, as long as they use the CDI protocol or the ST 2110 JPEG XS protocol. Each source or output can consist of one or many media streams.',
  )
  .configure({ ref: 'MediaStream' })

export type MediaStream = typeof MediaStreamSchema.infer

export const ListOfMediaStreamSchema = type(MediaStreamSchema)
  .array()
  .configure({ ref: '__listOfMediaStream' })

export type ListOfMediaStream = typeof ListOfMediaStreamSchema.infer

export const AddFlowMediaStreamsResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that you added media streams to.'),
  ),
  'MediaStreams?': type(ListOfMediaStreamSchema).and(
    type('unknown').describe('The media streams that you added to the flow.'),
  ),
}).configure({ ref: 'AddFlowMediaStreamsResponse' })

export type AddFlowMediaStreamsResponse = typeof AddFlowMediaStreamsResponseSchema.infer

export const FmtpRequestSchema = type({
  'ChannelOrder?': type(StringSchema).and(
    type('unknown').describe('The format of the audio channel.'),
  ),
  'Colorimetry?': type(ColorimetrySchema).and(
    type('unknown').describe('The format that is used for the representation of color.'),
  ),
  'ExactFramerate?': type(StringSchema).and(
    type('unknown').describe(
      'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
    ),
  ),
  'Par?': type(StringSchema).and(
    type('unknown').describe('The pixel aspect ratio (PAR) of the video.'),
  ),
  'Range?': type(RangeSchema).and(type('unknown').describe('The encoding range of the video.')),
  'ScanMode?': type(ScanModeSchema).and(
    type('unknown').describe(
      'The type of compression that was used to smooth the video’s appearance.',
    ),
  ),
  'Tcs?': type(TcsSchema).and(
    type('unknown').describe('The transfer characteristic system (TCS) that is used in the video.'),
  ),
})
  .describe('The settings that you want to use to define the media stream.')
  .configure({ ref: 'FmtpRequest' })

export type FmtpRequest = typeof FmtpRequestSchema.infer

export const MediaStreamAttributesRequestSchema = type({
  'Fmtp?': type(FmtpRequestSchema).and(
    type('unknown').describe('The settings that you want to use to define the media stream.'),
  ),
  'Lang?': type(StringSchema).and(
    type('unknown').describe('The audio language, in a format that is recognized by the receiver.'),
  ),
})
  .describe('Attributes that are related to the media stream.')
  .configure({ ref: 'MediaStreamAttributesRequest' })

export type MediaStreamAttributesRequest = typeof MediaStreamAttributesRequestSchema.infer

export const AddMediaStreamRequestSchema = type({
  'Attributes?': type(MediaStreamAttributesRequestSchema).and(
    type('unknown').describe('The attributes that you want to assign to the new media stream.'),
  ),
  'ClockRate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description that can help you quickly identify what your media stream is used for.',
    ),
  ),
  MediaStreamId: type(IntegerSchema).and(
    type('unknown').describe('A unique identifier for the media stream.'),
  ),
  MediaStreamName: type(StringSchema).and(
    type('unknown').describe('A name that helps you distinguish one media stream from another.'),
  ),
  MediaStreamType: type(MediaStreamTypeSchema).and(
    type('unknown').describe('The type of media stream.'),
  ),
  'VideoFormat?': type(StringSchema).and(type('unknown').describe('The resolution of the video.')),
})
  .describe('The media stream that you want to add to the flow.')
  .configure({ ref: 'AddMediaStreamRequest' })

export type AddMediaStreamRequest = typeof AddMediaStreamRequestSchema.infer

export const AlgorithmSchema = type("'aes128' | 'aes192' | 'aes256'").configure({
  ref: 'Algorithm',
})

export type Algorithm = typeof AlgorithmSchema.infer

export const KeyTypeSchema = type("'speke' | 'static-key' | 'srt-password'").configure({
  ref: 'KeyType',
})

export type KeyType = typeof KeyTypeSchema.infer

export const EncryptionSchema = type({
  'Algorithm?': type(AlgorithmSchema).and(
    type('unknown').describe(
      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
    ),
  ),
  'ConstantInitializationVector?': type(StringSchema).and(
    type('unknown').describe(
      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
    ),
  ),
  'DeviceId?': type(StringSchema).and(
    type('unknown').describe(
      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
  'KeyType?': type(KeyTypeSchema).and(
    type('unknown').describe(
      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
    ),
  ),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
    ),
  ),
  'SecretArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
})
  .describe('Information about the encryption of the flow.')
  .configure({ ref: 'Encryption' })

export type Encryption = typeof EncryptionSchema.infer

export const InterfaceSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the VPC interface.')),
})
  .describe(
    'The VPC interface that is used for the media stream associated with the source or output.',
  )
  .configure({ ref: 'Interface' })

export type Interface = typeof InterfaceSchema.infer

export const DestinationConfigurationSchema = type({
  DestinationIp: type(StringSchema).and(
    type('unknown').describe('The IP address where contents of the media stream will be sent.'),
  ),
  DestinationPort: type(IntegerSchema).and(
    type('unknown').describe(
      'The port to use when the content of the media stream is distributed to the output.',
    ),
  ),
  Interface: type(InterfaceSchema).and(
    type('unknown').describe(
      'The VPC interface that is used for the media stream associated with the output.',
    ),
  ),
  OutboundIp: type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the receiver requires in order to establish a connection with the flow. This value is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the CDI or ST 2110 JPEG XS protocol.',
    ),
  ),
})
  .describe('The transport parameters that are associated with an outbound media stream.')
  .configure({ ref: 'DestinationConfiguration' })

export type DestinationConfiguration = typeof DestinationConfigurationSchema.infer

export const ListOfDestinationConfigurationSchema = type(DestinationConfigurationSchema)
  .array()
  .configure({ ref: '__listOfDestinationConfiguration' })

export type ListOfDestinationConfiguration = typeof ListOfDestinationConfigurationSchema.infer

export const EncodingNameSchema = type("'jxsv' | 'raw' | 'smpte291' | 'pcm'").configure({
  ref: 'EncodingName',
})

export type EncodingName = typeof EncodingNameSchema.infer

export const DoubleSchema = type('number').configure({ ref: '__double' })

export type Double = typeof DoubleSchema.infer

export const EncoderProfileSchema = type("'main' | 'high'").configure({ ref: 'EncoderProfile' })

export type EncoderProfile = typeof EncoderProfileSchema.infer

export const EncodingParametersSchema = type({
  CompressionFactor: type(DoubleSchema).and(
    type('unknown').describe(
      'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
    ),
  ),
  EncoderProfile: type(EncoderProfileSchema).and(
    type('unknown').describe(
      'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol.',
    ),
  ),
})
  .describe(
    'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  )
  .configure({ ref: 'EncodingParameters' })

export type EncodingParameters = typeof EncodingParametersSchema.infer

export const MediaStreamOutputConfigurationSchema = type({
  'DestinationConfigurations?': type(ListOfDestinationConfigurationSchema).and(
    type('unknown').describe(
      'The transport parameters that are associated with each outbound media stream.',
    ),
  ),
  EncodingName: type(EncodingNameSchema).and(
    type('unknown').describe(
      'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
    ),
  ),
  'EncodingParameters?': type(EncodingParametersSchema).and(
    type('unknown').describe('Encoding parameters'),
  ),
  MediaStreamName: type(StringSchema).and(
    type('unknown').describe('The name of the media stream.'),
  ),
})
  .describe(
    'The media stream that is associated with the output, and the parameters for that association.',
  )
  .configure({ ref: 'MediaStreamOutputConfiguration' })

export type MediaStreamOutputConfiguration = typeof MediaStreamOutputConfigurationSchema.infer

export const ListOfMediaStreamOutputConfigurationSchema = type(MediaStreamOutputConfigurationSchema)
  .array()
  .configure({ ref: '__listOfMediaStreamOutputConfiguration' })

export type ListOfMediaStreamOutputConfiguration =
  typeof ListOfMediaStreamOutputConfigurationSchema.infer

export const ListOfStringSchema = type(StringSchema).array().configure({ ref: '__listOf__string' })

export type ListOfString = typeof ListOfStringSchema.infer

export const TransportSchema = type({
  'CidrAllowList?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
    ),
  ),
  'MaxLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
    ),
  ),
  'MaxSyncBuffer?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size of the buffer (in milliseconds) to use to sync incoming source data.',
    ),
  ),
  'MinLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
    ),
  ),
  Protocol: type(ProtocolSchema).and(
    type('unknown').describe('The protocol that is used by the source or output.'),
  ),
  'RemoteId?': type(StringSchema).and(
    type('unknown').describe('The remote ID for the Zixi-pull stream.'),
  ),
  'SenderControlPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
    ),
  ),
  'SenderIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow communicates with to initiate connection with the sender.',
    ),
  ),
  'SmoothingLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
    ),
  ),
  'SourceListenerAddress?': type(StringSchema).and(
    type('unknown').describe('Source IP or domain name for SRT-caller protocol.'),
  ),
  'SourceListenerPort?': type(IntegerSchema).and(
    type('unknown').describe('Source port for SRT-caller protocol.'),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
    ),
  ),
})
  .describe('Attributes related to the transport stream that are used in a source or output.')
  .configure({ ref: 'Transport' })

export type Transport = typeof TransportSchema.infer

export const ListOfIntegerSchema = type(IntegerSchema)
  .array()
  .configure({ ref: '__listOf__integer' })

export type ListOfInteger = typeof ListOfIntegerSchema.infer

export const OutputSchema = type({
  'DataTransferSubscriberFeePercent?': type(IntegerSchema).and(
    type('unknown').describe(
      'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
    ),
  ),
  'Description?': type(StringSchema).and(type('unknown').describe('A description of the output.')),
  'Destination?': type(StringSchema).and(
    type('unknown').describe('The address where you want to send the output.'),
  ),
  'Encryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
    ),
  ),
  'EntitlementArn?': type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the entitlement on the originator''s flow. This value is relevant only on entitled flows.",
    ),
  ),
  'ListenerAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the receiver requires in order to establish a connection with the flow. For public networking, the ListenerAddress is represented by the elastic IP address of the flow. For private networking, the ListenerAddress is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the Zixi pull or SRT listener protocol.',
    ),
  ),
  'MediaLiveInputArn?': type(StringSchema).and(
    type('unknown').describe(
      'The input ARN of the AWS Elemental MediaLive channel. This parameter is relevant only for outputs that were added by creating a MediaLive input.',
    ),
  ),
  'MediaStreamOutputConfigurations?': type(ListOfMediaStreamOutputConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for each media stream that is associated with the output.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the output. This value must be unique within the current flow.',
    ),
  ),
  OutputArn: type(StringSchema).and(type('unknown').describe('The ARN of the output.')),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port to use when content is distributed to this output.'),
  ),
  'Transport?': type(TransportSchema).and(
    type('unknown').describe(
      'Attributes related to the transport stream that are used in the output.',
    ),
  ),
  'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe('The name of the VPC interface attachment to use for this output.'),
  ),
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the bridge that added this output.'),
  ),
  'BridgePorts?': type(ListOfIntegerSchema).and(
    type('unknown').describe('The bridge output ports currently in use.'),
  ),
})
  .describe('The settings for an output.')
  .configure({ ref: 'Output' })

export type Output = typeof OutputSchema.infer

export const ListOfOutputSchema = type(OutputSchema).array().configure({ ref: '__listOfOutput' })

export type ListOfOutput = typeof ListOfOutputSchema.infer

export const AddFlowOutputsResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that these outputs were added to.'),
  ),
  'Outputs?': type(ListOfOutputSchema).and(
    type('unknown').describe('The details of the newly added outputs.'),
  ),
}).configure({ ref: 'AddFlowOutputsResponse' })

export type AddFlowOutputsResponse = typeof AddFlowOutputsResponseSchema.infer

export const InterfaceRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the VPC interface.')),
})
  .describe(
    'The VPC interface that you want to designate where the media stream is coming from or going to.',
  )
  .configure({ ref: 'InterfaceRequest' })

export type InterfaceRequest = typeof InterfaceRequestSchema.infer

export const DestinationConfigurationRequestSchema = type({
  DestinationIp: type(StringSchema).and(
    type('unknown').describe(
      'The IP address where you want MediaConnect to send contents of the media stream.',
    ),
  ),
  DestinationPort: type(IntegerSchema).and(
    type('unknown').describe(
      'The port that you want MediaConnect to use when it distributes the media stream to the output.',
    ),
  ),
  Interface: type(InterfaceRequestSchema).and(
    type('unknown').describe(
      'The VPC interface that you want to use for the media stream associated with the output.',
    ),
  ),
})
  .describe('The transport parameters that you want to associate with an outbound media stream.')
  .configure({ ref: 'DestinationConfigurationRequest' })

export type DestinationConfigurationRequest = typeof DestinationConfigurationRequestSchema.infer

export const ListOfDestinationConfigurationRequestSchema = type(
  DestinationConfigurationRequestSchema,
)
  .array()
  .configure({ ref: '__listOfDestinationConfigurationRequest' })

export type ListOfDestinationConfigurationRequest =
  typeof ListOfDestinationConfigurationRequestSchema.infer

export const EncodingParametersRequestSchema = type({
  CompressionFactor: type(DoubleSchema).and(
    type('unknown').describe(
      'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
    ),
  ),
  EncoderProfile: type(EncoderProfileSchema).and(
    type('unknown').describe(
      'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, if at least one source on the flow uses the CDI protocol.',
    ),
  ),
})
  .describe(
    'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  )
  .configure({ ref: 'EncodingParametersRequest' })

export type EncodingParametersRequest = typeof EncodingParametersRequestSchema.infer

export const MediaStreamOutputConfigurationRequestSchema = type({
  'DestinationConfigurations?': type(ListOfDestinationConfigurationRequestSchema).and(
    type('unknown').describe(
      'The transport parameters that you want to associate with the media stream.',
    ),
  ),
  EncodingName: type(EncodingNameSchema).and(
    type('unknown').describe(
      'The format that will be used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
    ),
  ),
  'EncodingParameters?': type(EncodingParametersRequestSchema).and(
    type('unknown').describe(
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
    ),
  ),
  MediaStreamName: type(StringSchema).and(
    type('unknown').describe('The name of the media stream that is associated with the output.'),
  ),
})
  .describe(
    'The media stream that you want to associate with the output, and the parameters for that association.',
  )
  .configure({ ref: 'MediaStreamOutputConfigurationRequest' })

export type MediaStreamOutputConfigurationRequest =
  typeof MediaStreamOutputConfigurationRequestSchema.infer

export const ListOfMediaStreamOutputConfigurationRequestSchema = type(
  MediaStreamOutputConfigurationRequestSchema,
)
  .array()
  .configure({ ref: '__listOfMediaStreamOutputConfigurationRequest' })

export type ListOfMediaStreamOutputConfigurationRequest =
  typeof ListOfMediaStreamOutputConfigurationRequestSchema.infer

export const AddOutputRequestSchema = type({
  'CidrAllowList?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
    ),
  ),
  'Destination?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address from which video will be sent to output destinations.',
    ),
  ),
  'Encryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
    ),
  ),
  'MaxLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
    ),
  ),
  'MediaStreamOutputConfigurations?': type(ListOfMediaStreamOutputConfigurationRequestSchema).and(
    type('unknown').describe(
      'The media streams that are associated with the output, and the parameters for those associations.',
    ),
  ),
  'MinLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the output. This value must be unique within the current flow.',
    ),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port to use when content is distributed to this output.'),
  ),
  Protocol: type(ProtocolSchema).and(
    type('unknown').describe('The protocol to use for the output.'),
  ),
  'RemoteId?': type(StringSchema).and(
    type('unknown').describe('The remote ID for the Zixi-pull output stream.'),
  ),
  'SenderControlPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
    ),
  ),
  'SmoothingLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
    ),
  ),
  'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe('The name of the VPC interface attachment to use for this output.'),
  ),
})
  .describe('The output that you want to add to this flow.')
  .configure({ ref: 'AddOutputRequest' })

export type AddOutputRequest = typeof AddOutputRequestSchema.infer

export const AddFlowOutputs420ExceptionSchema = type('unknown').configure({
  ref: 'AddFlowOutputs420Exception',
})

export type AddFlowOutputs420Exception = typeof AddFlowOutputs420ExceptionSchema.infer

export const InputConfigurationSchema = type({
  InputIp: type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow listens on for incoming content for a media stream.',
    ),
  ),
  InputPort: type(IntegerSchema).and(
    type('unknown').describe('The port that the flow listens on for an incoming media stream.'),
  ),
  Interface: type(InterfaceSchema).and(
    type('unknown').describe('The VPC interface where the media stream comes in from.'),
  ),
})
  .describe('The transport parameters that are associated with an incoming media stream.')
  .configure({ ref: 'InputConfiguration' })

export type InputConfiguration = typeof InputConfigurationSchema.infer

export const ListOfInputConfigurationSchema = type(InputConfigurationSchema)
  .array()
  .configure({ ref: '__listOfInputConfiguration' })

export type ListOfInputConfiguration = typeof ListOfInputConfigurationSchema.infer

export const MediaStreamSourceConfigurationSchema = type({
  EncodingName: type(EncodingNameSchema).and(
    type('unknown').describe(
      'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
    ),
  ),
  'InputConfigurations?': type(ListOfInputConfigurationSchema).and(
    type('unknown').describe(
      'The transport parameters that are associated with an incoming media stream.',
    ),
  ),
  MediaStreamName: type(StringSchema).and(
    type('unknown').describe('The name of the media stream.'),
  ),
})
  .describe(
    'The media stream that is associated with the source, and the parameters for that association.',
  )
  .configure({ ref: 'MediaStreamSourceConfiguration' })

export type MediaStreamSourceConfiguration = typeof MediaStreamSourceConfigurationSchema.infer

export const ListOfMediaStreamSourceConfigurationSchema = type(MediaStreamSourceConfigurationSchema)
  .array()
  .configure({ ref: '__listOfMediaStreamSourceConfiguration' })

export type ListOfMediaStreamSourceConfiguration =
  typeof ListOfMediaStreamSourceConfigurationSchema.infer

export const GatewayBridgeSourceSchema = type({
  BridgeArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the bridge feeding this flow.'),
  ),
  'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe(
      'The name of the VPC interface attachment to use for this bridge source.',
    ),
  ),
})
  .describe('The source configuration for cloud flows receiving a stream from a bridge.')
  .configure({ ref: 'GatewayBridgeSource' })

export type GatewayBridgeSource = typeof GatewayBridgeSourceSchema.infer

export const SourceSchema = type({
  'DataTransferSubscriberFeePercent?': type(IntegerSchema).and(
    type('unknown').describe(
      'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
    ),
  ),
  'Decryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'The type of encryption that is used on the content ingested from this source.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
    ),
  ),
  'EntitlementArn?': type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the entitlement that allows you to subscribe to content that comes from another AWS account. The entitlement is set by the content originator and the ARN is generated as part of the originator's flow.",
    ),
  ),
  'IngestIp?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow will be listening on for incoming content.',
    ),
  ),
  'IngestPort?': type(IntegerSchema).and(
    type('unknown').describe('The port that the flow will be listening on for incoming content.'),
  ),
  'MediaStreamSourceConfigurations?': type(ListOfMediaStreamSourceConfigurationSchema).and(
    type('unknown').describe(
      'The media streams that are associated with the source, and the parameters for those associations.',
    ),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the source.')),
  'SenderControlPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
    ),
  ),
  'SenderIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow communicates with to initiate connection with the sender.',
    ),
  ),
  SourceArn: type(StringSchema).and(type('unknown').describe('The ARN of the source.')),
  'Transport?': type(TransportSchema).and(
    type('unknown').describe(
      'Attributes related to the transport stream that are used in the source.',
    ),
  ),
  'VpcInterfaceName?': type(StringSchema).and(
    type('unknown').describe('The name of the VPC interface that is used for this source.'),
  ),
  'WhitelistCidr?': type(StringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  'GatewayBridgeSource?': type(GatewayBridgeSourceSchema).and(
    type('unknown').describe(
      'The source configuration for cloud flows receiving a stream from a bridge.',
    ),
  ),
})
  .describe('The settings for the source of the flow.')
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const ListOfSourceSchema = type(SourceSchema).array().configure({ ref: '__listOfSource' })

export type ListOfSource = typeof ListOfSourceSchema.infer

export const AddFlowSourcesResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that these sources were added to.'),
  ),
  'Sources?': type(ListOfSourceSchema).and(
    type('unknown').describe('The details of the newly added sources.'),
  ),
}).configure({ ref: 'AddFlowSourcesResponse' })

export type AddFlowSourcesResponse = typeof AddFlowSourcesResponseSchema.infer

export const InputConfigurationRequestSchema = type({
  InputPort: type(IntegerSchema).and(
    type('unknown').describe(
      'The port that you want the flow to listen on for an incoming media stream.',
    ),
  ),
  Interface: type(InterfaceRequestSchema).and(
    type('unknown').describe(
      'The VPC interface that you want to use for the incoming media stream.',
    ),
  ),
})
  .describe('The transport parameters that you want to associate with an incoming media stream.')
  .configure({ ref: 'InputConfigurationRequest' })

export type InputConfigurationRequest = typeof InputConfigurationRequestSchema.infer

export const ListOfInputConfigurationRequestSchema = type(InputConfigurationRequestSchema)
  .array()
  .configure({ ref: '__listOfInputConfigurationRequest' })

export type ListOfInputConfigurationRequest = typeof ListOfInputConfigurationRequestSchema.infer

export const MediaStreamSourceConfigurationRequestSchema = type({
  EncodingName: type(EncodingNameSchema).and(
    type('unknown').describe(
      'The format you want to use to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
    ),
  ),
  'InputConfigurations?': type(ListOfInputConfigurationRequestSchema).and(
    type('unknown').describe(
      'The transport parameters that you want to associate with the media stream.',
    ),
  ),
  MediaStreamName: type(StringSchema).and(
    type('unknown').describe('The name of the media stream.'),
  ),
})
  .describe('The definition of a media stream that you want to associate with the source.')
  .configure({ ref: 'MediaStreamSourceConfigurationRequest' })

export type MediaStreamSourceConfigurationRequest =
  typeof MediaStreamSourceConfigurationRequestSchema.infer

export const ListOfMediaStreamSourceConfigurationRequestSchema = type(
  MediaStreamSourceConfigurationRequestSchema,
)
  .array()
  .configure({ ref: '__listOfMediaStreamSourceConfigurationRequest' })

export type ListOfMediaStreamSourceConfigurationRequest =
  typeof ListOfMediaStreamSourceConfigurationRequestSchema.infer

export const SetGatewayBridgeSourceRequestSchema = type({
  BridgeArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the bridge feeding this flow.'),
  ),
  'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe(
      'The name of the VPC interface attachment to use for this bridge source.',
    ),
  ),
})
  .describe('The source configuration for cloud flows receiving a stream from a bridge.')
  .configure({ ref: 'SetGatewayBridgeSourceRequest' })

export type SetGatewayBridgeSourceRequest = typeof SetGatewayBridgeSourceRequestSchema.infer

export const SetSourceRequestSchema = type({
  'Decryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
    ),
  ),
  'EntitlementArn?': type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
    ),
  ),
  'IngestPort?': type(IntegerSchema).and(
    type('unknown').describe('The port that the flow will be listening on for incoming content.'),
  ),
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
    ),
  ),
  'MaxLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
    ),
  ),
  'MaxSyncBuffer?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size of the buffer (in milliseconds) to use to sync incoming source data.',
    ),
  ),
  'MediaStreamSourceConfigurations?': type(ListOfMediaStreamSourceConfigurationRequestSchema).and(
    type('unknown').describe(
      'The media streams that are associated with the source, and the parameters for those associations.',
    ),
  ),
  'MinLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the source.')),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe('The protocol that is used by the source.'),
  ),
  'SenderControlPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
    ),
  ),
  'SenderIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow communicates with to initiate connection with the sender.',
    ),
  ),
  'SourceListenerAddress?': type(StringSchema).and(
    type('unknown').describe('Source IP or domain name for SRT-caller protocol.'),
  ),
  'SourceListenerPort?': type(IntegerSchema).and(
    type('unknown').describe('Source port for SRT-caller protocol.'),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
    ),
  ),
  'VpcInterfaceName?': type(StringSchema).and(
    type('unknown').describe('The name of the VPC interface to use for this source.'),
  ),
  'WhitelistCidr?': type(StringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  'GatewayBridgeSource?': type(SetGatewayBridgeSourceRequestSchema).and(
    type('unknown').describe(
      'The source configuration for cloud flows receiving a stream from a bridge.',
    ),
  ),
})
  .describe('The settings for the source of the flow.')
  .configure({ ref: 'SetSourceRequest' })

export type SetSourceRequest = typeof SetSourceRequestSchema.infer

export const NetworkInterfaceTypeSchema = type("'ena' | 'efa'").configure({
  ref: 'NetworkInterfaceType',
})

export type NetworkInterfaceType = typeof NetworkInterfaceTypeSchema.infer

export const VpcInterfaceSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'Immutable and has to be a unique against other VpcInterfaces in this Flow.',
    ),
  ),
  NetworkInterfaceIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      "IDs of the network interfaces created in customer's account by MediaConnect.",
    ),
  ),
  NetworkInterfaceType: type(NetworkInterfaceTypeSchema).and(
    type('unknown').describe('The type of network interface.'),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      "Role Arn MediaConnect can assumes to create ENIs in customer's account",
    ),
  ),
  SecurityGroupIds: type(ListOfStringSchema).and(
    type('unknown').describe('Security Group IDs to be used on ENI.'),
  ),
  SubnetId: type(StringSchema).and(
    type('unknown').describe('Subnet must be in the AZ of the Flow'),
  ),
})
  .describe('The settings for a VPC Source.')
  .configure({ ref: 'VpcInterface' })

export type VpcInterface = typeof VpcInterfaceSchema.infer

export const ListOfVpcInterfaceSchema = type(VpcInterfaceSchema)
  .array()
  .configure({ ref: '__listOfVpcInterface' })

export type ListOfVpcInterface = typeof ListOfVpcInterfaceSchema.infer

export const AddFlowVpcInterfacesResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that these VPC interfaces were added to.'),
  ),
  'VpcInterfaces?': type(ListOfVpcInterfaceSchema).and(
    type('unknown').describe('The details of the newly added VPC interfaces.'),
  ),
}).configure({ ref: 'AddFlowVpcInterfacesResponse' })

export type AddFlowVpcInterfacesResponse = typeof AddFlowVpcInterfacesResponseSchema.infer

export const VpcInterfaceRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the VPC Interface. This value must be unique within the current flow.',
    ),
  ),
  'NetworkInterfaceType?': type(NetworkInterfaceTypeSchema).and(
    type('unknown').describe(
      'The type of network interface. If this value is not included in the request, MediaConnect uses ENA as the networkInterfaceType.',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      "Role Arn MediaConnect can assumes to create ENIs in customer's account",
    ),
  ),
  SecurityGroupIds: type(ListOfStringSchema).and(
    type('unknown').describe('Security Group IDs to be used on ENI.'),
  ),
  SubnetId: type(StringSchema).and(
    type('unknown').describe('Subnet must be in the AZ of the Flow'),
  ),
})
  .describe('Desired VPC Interface for a Flow')
  .configure({ ref: 'VpcInterfaceRequest' })

export type VpcInterfaceRequest = typeof VpcInterfaceRequestSchema.infer

export const MessageDetailSchema = type({
  Code: type(StringSchema).and(type('unknown').describe('The error code.')),
  Message: type(StringSchema).and(
    type('unknown').describe(
      'The specific error message that MediaConnect returns to help you understand the reason that the request did not succeed.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(type('unknown').describe('The name of the resource.')),
}).configure({ ref: 'MessageDetail' })

export type MessageDetail = typeof MessageDetailSchema.infer

export const ListOfMessageDetailSchema = type(MessageDetailSchema)
  .array()
  .configure({ ref: '__listOfMessageDetail' })

export type ListOfMessageDetail = typeof ListOfMessageDetailSchema.infer

export const BridgeStateSchema = type(
  "'CREATING' | 'STANDBY' | 'STARTING' | 'DEPLOYING' | 'ACTIVE' | 'STOPPING' | 'DELETING' | 'DELETED' | 'START_FAILED' | 'START_PENDING' | 'STOP_FAILED' | 'UPDATING'",
).configure({ ref: 'BridgeState' })

export type BridgeState = typeof BridgeStateSchema.infer

export const EgressGatewayBridgeSchema = type({
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe('The ID of the instance running this bridge.'),
  ),
  MaxBitrate: type(IntegerSchema).and(
    type('unknown').describe('The maximum expected bitrate (in bps) of the egress bridge.'),
  ),
}).configure({ ref: 'EgressGatewayBridge' })

export type EgressGatewayBridge = typeof EgressGatewayBridgeSchema.infer

export const IngressGatewayBridgeSchema = type({
  'InstanceId?': type(StringSchema).and(
    type('unknown').describe('The ID of the instance running this bridge.'),
  ),
  MaxBitrate: type(IntegerSchema).and(
    type('unknown').describe('The maximum expected bitrate (in bps) of the ingress bridge.'),
  ),
  MaxOutputs: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of outputs on the ingress bridge.'),
  ),
}).configure({ ref: 'IngressGatewayBridge' })

export type IngressGatewayBridge = typeof IngressGatewayBridgeSchema.infer

export const FailoverModeSchema = type("'MERGE' | 'FAILOVER'").configure({ ref: 'FailoverMode' })

export type FailoverMode = typeof FailoverModeSchema.infer

export const SourcePrioritySchema = type({
  'PrimarySource?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the source you choose as the primary source for this flow.',
    ),
  ),
})
  .describe(
    'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
  )
  .configure({ ref: 'SourcePriority' })

export type SourcePriority = typeof SourcePrioritySchema.infer

export const StateSchema = type("'ENABLED' | 'DISABLED'").configure({ ref: 'State' })

export type State = typeof StateSchema.infer

export const FailoverConfigSchema = type({
  'FailoverMode?': type(FailoverModeSchema).and(
    type('unknown').describe(
      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
    ),
  ),
  'RecoveryWindow?': type(IntegerSchema).and(
    type('unknown').describe('Search window time to look for dash-7 packets'),
  ),
  'SourcePriority?': type(SourcePrioritySchema).and(
    type('unknown').describe(
      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
    ),
  ),
  'State?': type(StateSchema).and('unknown'),
})
  .describe('The settings for source failover.')
  .configure({ ref: 'FailoverConfig' })

export type FailoverConfig = typeof FailoverConfigSchema.infer

export const BridgeSchema = type({
  BridgeArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the bridge.'),
  ),
  'BridgeMessages?': type(ListOfMessageDetailSchema).and('unknown'),
  BridgeState: type(BridgeStateSchema).and('unknown'),
  'EgressGatewayBridge?': type(EgressGatewayBridgeSchema).and('unknown'),
  'IngressGatewayBridge?': type(IngressGatewayBridgeSchema).and('unknown'),
  Name: type(StringSchema).and(type('unknown').describe('The name of the bridge.')),
  'Outputs?': type(ListOfBridgeOutputSchema).and(
    type('unknown').describe('The outputs on this bridge.'),
  ),
  PlacementArn: type(StringSchema).and(
    type('unknown').describe('The placement Amazon Resource Number (ARN) of the bridge.'),
  ),
  'SourceFailoverConfig?': type(FailoverConfigSchema).and('unknown'),
  'Sources?': type(ListOfBridgeSourceSchema).and(
    type('unknown').describe('The sources on this bridge.'),
  ),
})
  .describe(
    "A Bridge is the connection between your datacenter's Instances and the AWS cloud. A bridge can be used to send video from the AWS cloud to your datacenter or from your datacenter to the AWS cloud.",
  )
  .configure({ ref: 'Bridge' })

export type Bridge = typeof BridgeSchema.infer

export const CreateBridgeResponseSchema = type({
  'Bridge?': type(BridgeSchema).and('unknown'),
}).configure({ ref: 'CreateBridgeResponse' })

export type CreateBridgeResponse = typeof CreateBridgeResponseSchema.infer

export const CreateBridge420ExceptionSchema = type('unknown').configure({
  ref: 'CreateBridge420Exception',
})

export type CreateBridge420Exception = typeof CreateBridge420ExceptionSchema.infer

export const EntitlementStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'EntitlementStatus',
})

export type EntitlementStatus = typeof EntitlementStatusSchema.infer

export const EntitlementSchema = type({
  'DataTransferSubscriberFeePercent?': type(IntegerSchema).and(
    type('unknown').describe(
      'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the entitlement.'),
  ),
  'Encryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'The type of encryption that will be used on the output that is associated with this entitlement.',
    ),
  ),
  EntitlementArn: type(StringSchema).and(type('unknown').describe('The ARN of the entitlement.')),
  'EntitlementStatus?': type(EntitlementStatusSchema).and(
    type('unknown').describe('An indication of whether the entitlement is enabled.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the entitlement.')),
  Subscribers: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
    ),
  ),
})
  .describe('The settings for a flow entitlement.')
  .configure({ ref: 'Entitlement' })

export type Entitlement = typeof EntitlementSchema.infer

export const ListOfEntitlementSchema = type(EntitlementSchema)
  .array()
  .configure({ ref: '__listOfEntitlement' })

export type ListOfEntitlement = typeof ListOfEntitlementSchema.infer

export const StatusSchema = type(
  "'STANDBY' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'STARTING' | 'STOPPING' | 'ERROR'",
).configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const MaintenanceDaySchema = type(
  "'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'",
).configure({ ref: 'MaintenanceDay' })

export type MaintenanceDay = typeof MaintenanceDaySchema.infer

export const MaintenanceSchema = type({
  'MaintenanceDay?': type(MaintenanceDaySchema).and(
    type('unknown').describe(
      'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
    ),
  ),
  'MaintenanceDeadline?': type(StringSchema).and(
    type('unknown').describe(
      'The Maintenance has to be performed before this deadline in ISO UTC format. Example: 2021-01-30T08:30:00Z.',
    ),
  ),
  'MaintenanceScheduledDate?': type(StringSchema).and(
    type('unknown').describe(
      'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
    ),
  ),
  'MaintenanceStartHour?': type(StringSchema).and(
    type('unknown').describe(
      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
    ),
  ),
})
  .describe('The maintenance setting of a flow')
  .configure({ ref: 'Maintenance' })

export type Maintenance = typeof MaintenanceSchema.infer

export const FlowSchema = type({
  AvailabilityZone: type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the flow. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
    ),
  ),
  'EgressIp?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address from which video will be sent to output destinations.',
    ),
  ),
  Entitlements: type(ListOfEntitlementSchema).and(
    type('unknown').describe('The entitlements in this flow.'),
  ),
  FlowArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow.'),
  ),
  'MediaStreams?': type(ListOfMediaStreamSchema).and(
    type('unknown').describe(
      'The media streams that are associated with the flow. After you associate a media stream with a source, you can also associate it with outputs on the flow.',
    ),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the flow.')),
  Outputs: type(ListOfOutputSchema).and(type('unknown').describe('The outputs in this flow.')),
  Source: type(SourceSchema).and('unknown'),
  'SourceFailoverConfig?': type(FailoverConfigSchema).and('unknown'),
  'Sources?': type(ListOfSourceSchema).and('unknown'),
  Status: type(StatusSchema).and(type('unknown').describe('The current status of the flow.')),
  'VpcInterfaces?': type(ListOfVpcInterfaceSchema).and(
    type('unknown').describe('The VPC Interfaces for this flow.'),
  ),
  'Maintenance?': type(MaintenanceSchema).and('unknown'),
})
  .describe('The settings for a flow, including its source, outputs, and entitlements.')
  .configure({ ref: 'Flow' })

export type Flow = typeof FlowSchema.infer

export const CreateFlowResponseSchema = type({
  'Flow?': type(FlowSchema).and('unknown'),
}).configure({ ref: 'CreateFlowResponse' })

export type CreateFlowResponse = typeof CreateFlowResponseSchema.infer

export const GrantEntitlementRequestSchema = type({
  'DataTransferSubscriberFeePercent?': type(IntegerSchema).and(
    type('unknown').describe(
      'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
    ),
  ),
  'Encryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'The type of encryption that will be used on the output that is associated with this entitlement. Allowable encryption types: static-key, speke.',
    ),
  ),
  'EntitlementStatus?': type(EntitlementStatusSchema).and(
    type('unknown').describe(
      'An indication of whether the new entitlement should be enabled or disabled as soon as it is created. If you don’t specify the entitlementStatus field in your request, MediaConnect sets it to ENABLED.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the entitlement. This value must be unique within the current flow.',
    ),
  ),
  Subscribers: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flows using your content as the source.',
    ),
  ),
})
  .describe('The entitlements that you want to grant on a flow.')
  .configure({ ref: 'GrantEntitlementRequest' })

export type GrantEntitlementRequest = typeof GrantEntitlementRequestSchema.infer

export const CreateFlow420ExceptionSchema = type('unknown').configure({
  ref: 'CreateFlow420Exception',
})

export type CreateFlow420Exception = typeof CreateFlow420ExceptionSchema.infer

export const GatewayStateSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'ERROR' | 'DELETING' | 'DELETED'",
).configure({ ref: 'GatewayState' })

export type GatewayState = typeof GatewayStateSchema.infer

export const GatewayNetworkSchema = type({
  CidrBlock: type(StringSchema).and(
    type('unknown').describe(
      'A unique IP address range to use for this network. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the network. This name is used to reference the network and must be unique among networks in this gateway.',
    ),
  ),
})
  .describe('The network settings for a gateway.')
  .configure({ ref: 'GatewayNetwork' })

export type GatewayNetwork = typeof GatewayNetworkSchema.infer

export const ListOfGatewayNetworkSchema = type(GatewayNetworkSchema)
  .array()
  .configure({ ref: '__listOfGatewayNetwork' })

export type ListOfGatewayNetwork = typeof ListOfGatewayNetworkSchema.infer

export const GatewaySchema = type({
  EgressCidrBlocks: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  GatewayArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the gateway.'),
  ),
  'GatewayMessages?': type(ListOfMessageDetailSchema).and('unknown'),
  'GatewayState?': type(GatewayStateSchema).and(
    type('unknown').describe('The current status of the gateway.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the gateway. This name can not be modified after the gateway is created.',
    ),
  ),
  Networks: type(ListOfGatewayNetworkSchema).and(
    type('unknown').describe('The list of networks in the gateway.'),
  ),
})
  .describe('The settings for a gateway, including its networks.')
  .configure({ ref: 'Gateway' })

export type Gateway = typeof GatewaySchema.infer

export const CreateGatewayResponseSchema = type({
  'Gateway?': type(GatewaySchema).and('unknown'),
}).configure({ ref: 'CreateGatewayResponse' })

export type CreateGatewayResponse = typeof CreateGatewayResponseSchema.infer

export const CreateGateway420ExceptionSchema = type('unknown').configure({
  ref: 'CreateGateway420Exception',
})

export type CreateGateway420Exception = typeof CreateGateway420ExceptionSchema.infer

export const DeleteBridgeResponseSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the deleted bridge.'),
  ),
}).configure({ ref: 'DeleteBridgeResponse' })

export type DeleteBridgeResponse = typeof DeleteBridgeResponseSchema.infer

export const DeleteFlowResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that was deleted.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe('The status of the flow when the DeleteFlow process begins.'),
  ),
}).configure({ ref: 'DeleteFlowResponse' })

export type DeleteFlowResponse = typeof DeleteFlowResponseSchema.infer

export const DeleteGatewayResponseSchema = type({
  'GatewayArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the gateway that was deleted.'),
  ),
}).configure({ ref: 'DeleteGatewayResponse' })

export type DeleteGatewayResponse = typeof DeleteGatewayResponseSchema.infer

export const InstanceStateSchema = type(
  "'REGISTERING' | 'ACTIVE' | 'DEREGISTERING' | 'DEREGISTERED' | 'REGISTRATION_ERROR' | 'DEREGISTRATION_ERROR'",
).configure({ ref: 'InstanceState' })

export type InstanceState = typeof InstanceStateSchema.infer

export const DeregisterGatewayInstanceResponseSchema = type({
  'GatewayInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
  'InstanceState?': type(InstanceStateSchema).and(
    type('unknown').describe('The status of the instance.'),
  ),
}).configure({ ref: 'DeregisterGatewayInstanceResponse' })

export type DeregisterGatewayInstanceResponse = typeof DeregisterGatewayInstanceResponseSchema.infer

export const DescribeBridgeResponseSchema = type({
  'Bridge?': type(BridgeSchema).and('unknown'),
}).configure({ ref: 'DescribeBridgeResponse' })

export type DescribeBridgeResponse = typeof DescribeBridgeResponseSchema.infer

export const MessagesSchema = type({
  Errors: type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of errors that might have been generated from processes on this flow.',
    ),
  ),
})
  .describe('Messages that provide the state of the flow.')
  .configure({ ref: 'Messages' })

export type Messages = typeof MessagesSchema.infer

export const DescribeFlowResponseSchema = type({
  'Flow?': type(FlowSchema).and('unknown'),
  'Messages?': type(MessagesSchema).and('unknown'),
}).configure({ ref: 'DescribeFlowResponse' })

export type DescribeFlowResponse = typeof DescribeFlowResponseSchema.infer

export const DescribeGatewayResponseSchema = type({
  'Gateway?': type(GatewaySchema).and('unknown'),
}).configure({ ref: 'DescribeGatewayResponse' })

export type DescribeGatewayResponse = typeof DescribeGatewayResponseSchema.infer

export const BridgePlacementSchema = type("'AVAILABLE' | 'LOCKED'").configure({
  ref: 'BridgePlacement',
})

export type BridgePlacement = typeof BridgePlacementSchema.infer

export const ConnectionStatusSchema = type("'CONNECTED' | 'DISCONNECTED'").configure({
  ref: 'ConnectionStatus',
})

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const GatewayInstanceSchema = type({
  BridgePlacement: type(BridgePlacementSchema).and(
    type('unknown').describe(
      'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
    ),
  ),
  ConnectionStatus: type(ConnectionStatusSchema).and(
    type('unknown').describe('The connection state of the instance.'),
  ),
  GatewayArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
  GatewayInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the gateway.'),
  ),
  InstanceId: type(StringSchema).and(
    type('unknown').describe(
      'The managed instance ID generated by the SSM install. This will begin with "mi-".',
    ),
  ),
  'InstanceMessages?': type(ListOfMessageDetailSchema).and('unknown'),
  InstanceState: type(InstanceStateSchema).and(
    type('unknown').describe('The status of the instance.'),
  ),
  RunningBridgeCount: type(IntegerSchema).and(
    type('unknown').describe('The running bridge count.'),
  ),
})
  .describe('The settings for an instance in a gateway.')
  .configure({ ref: 'GatewayInstance' })

export type GatewayInstance = typeof GatewayInstanceSchema.infer

export const DescribeGatewayInstanceResponseSchema = type({
  'GatewayInstance?': type(GatewayInstanceSchema).and('unknown'),
}).configure({ ref: 'DescribeGatewayInstanceResponse' })

export type DescribeGatewayInstanceResponse = typeof DescribeGatewayInstanceResponseSchema.infer

export const DurationUnitsSchema = type("'MONTHS'").configure({ ref: 'DurationUnits' })

export type DurationUnits = typeof DurationUnitsSchema.infer

export const PriceUnitsSchema = type("'HOURLY'").configure({ ref: 'PriceUnits' })

export type PriceUnits = typeof PriceUnitsSchema.infer

export const ResourceTypeSchema = type("'Mbps_Outbound_Bandwidth'").configure({
  ref: 'ResourceType',
})

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceSpecificationSchema = type({
  'ReservedBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of outbound bandwidth that is discounted in the offering.',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource and the unit that is being billed for.'),
  ),
})
  .describe('A definition of what is being billed for, including the type and amount.')
  .configure({ ref: 'ResourceSpecification' })

export type ResourceSpecification = typeof ResourceSpecificationSchema.infer

export const OfferingSchema = type({
  CurrencyCode: type(StringSchema).and(
    type('unknown').describe(
      'The type of currency that is used for billing. The currencyCode used for all reservations is US dollars.',
    ),
  ),
  Duration: type(IntegerSchema).and(
    type('unknown').describe('The length of time that your reservation would be active.'),
  ),
  DurationUnits: type(DurationUnitsSchema).and(
    type('unknown').describe('The unit of measurement for the duration of the offering.'),
  ),
  OfferingArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
    ),
  ),
  OfferingDescription: type(StringSchema).and(
    type('unknown').describe('A description of the offering.'),
  ),
  PricePerUnit: type(StringSchema).and(
    type('unknown').describe(
      'The cost of a single unit. This value, in combination with priceUnits, makes up the rate.',
    ),
  ),
  PriceUnits: type(PriceUnitsSchema).and(
    type('unknown').describe(
      'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate.',
    ),
  ),
  ResourceSpecification: type(ResourceSpecificationSchema).and(
    type('unknown').describe(
      'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering.',
    ),
  ),
})
  .describe(
    'A savings plan that reserves a certain amount of outbound bandwidth usage at a discounted rate each month over a period of time.',
  )
  .configure({ ref: 'Offering' })

export type Offering = typeof OfferingSchema.infer

export const DescribeOfferingResponseSchema = type({
  'Offering?': type(OfferingSchema).and('unknown'),
}).configure({ ref: 'DescribeOfferingResponse' })

export type DescribeOfferingResponse = typeof DescribeOfferingResponseSchema.infer

export const ReservationStateSchema = type(
  "'ACTIVE' | 'EXPIRED' | 'PROCESSING' | 'CANCELED'",
).configure({ ref: 'ReservationState' })

export type ReservationState = typeof ReservationStateSchema.infer

export const ReservationSchema = type({
  CurrencyCode: type(StringSchema).and(
    type('unknown').describe(
      'The type of currency that is used for billing. The currencyCode used for your reservation is US dollars.',
    ),
  ),
  Duration: type(IntegerSchema).and(
    type('unknown').describe(
      'The length of time that this reservation is active. MediaConnect defines this value in the offering.',
    ),
  ),
  DurationUnits: type(DurationUnitsSchema).and(
    type('unknown').describe(
      'The unit of measurement for the duration of the reservation. MediaConnect defines this value in the offering.',
    ),
  ),
  End: type(StringSchema).and(
    type('unknown').describe(
      "The day and time that this reservation expires. This value is calculated based on the start date and time that you set and the offering's duration.",
    ),
  ),
  OfferingArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
    ),
  ),
  OfferingDescription: type(StringSchema).and(
    type('unknown').describe(
      'A description of the offering. MediaConnect defines this value in the offering.',
    ),
  ),
  PricePerUnit: type(StringSchema).and(
    type('unknown').describe(
      'The cost of a single unit. This value, in combination with priceUnits, makes up the rate. MediaConnect defines this value in the offering.',
    ),
  ),
  PriceUnits: type(PriceUnitsSchema).and(
    type('unknown').describe(
      'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate. MediaConnect defines this value in the offering.',
    ),
  ),
  ReservationArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that MediaConnect assigns to the reservation when you purchase an offering.',
    ),
  ),
  ReservationName: type(StringSchema).and(
    type('unknown').describe(
      'The name that you assigned to the reservation when you purchased the offering.',
    ),
  ),
  ReservationState: type(ReservationStateSchema).and(
    type('unknown').describe('The status of your reservation.'),
  ),
  ResourceSpecification: type(ResourceSpecificationSchema).and(
    type('unknown').describe(
      'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering. MediaConnect defines the values that make up the resourceSpecification in the offering.',
    ),
  ),
  Start: type(StringSchema).and(
    type('unknown').describe(
      'The day and time that the reservation becomes active. You set this value when you purchase the offering.',
    ),
  ),
})
  .describe(
    'A pricing agreement for a discounted rate for a specific outbound bandwidth that your MediaConnect account will use each month over a specific time period. The discounted rate in the reservation applies to outbound bandwidth for all flows from your account until your account reaches the amount of bandwidth in your reservation. If you use more outbound bandwidth than the agreed upon amount in a single month, the overage is charged at the on-demand rate.',
  )
  .configure({ ref: 'Reservation' })

export type Reservation = typeof ReservationSchema.infer

export const DescribeReservationResponseSchema = type({
  'Reservation?': type(ReservationSchema).and('unknown'),
}).configure({ ref: 'DescribeReservationResponse' })

export type DescribeReservationResponse = typeof DescribeReservationResponseSchema.infer

export const GrantFlowEntitlementsResponseSchema = type({
  'Entitlements?': type(ListOfEntitlementSchema).and(
    type('unknown').describe('The entitlements that were just granted.'),
  ),
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that these entitlements were granted to.'),
  ),
}).configure({ ref: 'GrantFlowEntitlementsResponse' })

export type GrantFlowEntitlementsResponse = typeof GrantFlowEntitlementsResponseSchema.infer

export const GrantFlowEntitlements420ExceptionSchema = type('unknown').configure({
  ref: 'GrantFlowEntitlements420Exception',
})

export type GrantFlowEntitlements420Exception = typeof GrantFlowEntitlements420ExceptionSchema.infer

export const ListedBridgeSchema = type({
  BridgeArn: type(StringSchema).and(type('unknown').describe('The ARN of the bridge.')),
  BridgeState: type(BridgeStateSchema).and('unknown'),
  BridgeType: type(StringSchema).and(type('unknown').describe('The type of the bridge.')),
  Name: type(StringSchema).and(type('unknown').describe('The name of the bridge.')),
  PlacementArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the gateway associated with the bridge.'),
  ),
})
  .describe('Displays details of the selected bridge.')
  .configure({ ref: 'ListedBridge' })

export type ListedBridge = typeof ListedBridgeSchema.infer

export const ListOfListedBridgeSchema = type(ListedBridgeSchema)
  .array()
  .configure({ ref: '__listOfListedBridge' })

export type ListOfListedBridge = typeof ListOfListedBridgeSchema.infer

export const ListBridgesResponseSchema = type({
  'Bridges?': type(ListOfListedBridgeSchema).and(
    type('unknown').describe('A list of bridge summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListBridges request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListBridges request a second time and specify the NextToken value.',
    ),
  ),
}).configure({ ref: 'ListBridgesResponse' })

export type ListBridgesResponse = typeof ListBridgesResponseSchema.infer

export const ListedEntitlementSchema = type({
  'DataTransferSubscriberFeePercent?': type(IntegerSchema).and(
    type('unknown').describe(
      'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
    ),
  ),
  EntitlementArn: type(StringSchema).and(type('unknown').describe('The ARN of the entitlement.')),
  EntitlementName: type(StringSchema).and(type('unknown').describe('The name of the entitlement.')),
})
  .describe('An entitlement that has been granted to you from other AWS accounts.')
  .configure({ ref: 'ListedEntitlement' })

export type ListedEntitlement = typeof ListedEntitlementSchema.infer

export const ListOfListedEntitlementSchema = type(ListedEntitlementSchema)
  .array()
  .configure({ ref: '__listOfListedEntitlement' })

export type ListOfListedEntitlement = typeof ListOfListedEntitlementSchema.infer

export const ListEntitlementsResponseSchema = type({
  'Entitlements?': type(ListOfListedEntitlementSchema).and(
    type('unknown').describe(
      'A list of entitlements that have been granted to you from other AWS accounts.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListEntitlements request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListEntitlements request a second time and specify the NextToken value.',
    ),
  ),
}).configure({ ref: 'ListEntitlementsResponse' })

export type ListEntitlementsResponse = typeof ListEntitlementsResponseSchema.infer

export const SourceTypeSchema = type("'OWNED' | 'ENTITLED'").configure({ ref: 'SourceType' })

export type SourceType = typeof SourceTypeSchema.infer

export const ListedFlowSchema = type({
  AvailabilityZone: type(StringSchema).and(
    type('unknown').describe('The Availability Zone that the flow was created in.'),
  ),
  Description: type(StringSchema).and(type('unknown').describe('A description of the flow.')),
  FlowArn: type(StringSchema).and(type('unknown').describe('The ARN of the flow.')),
  Name: type(StringSchema).and(type('unknown').describe('The name of the flow.')),
  SourceType: type(SourceTypeSchema).and(
    type('unknown').describe(
      'The type of source. This value is either owned (originated somewhere other than an AWS Elemental MediaConnect flow owned by another AWS account) or entitled (originated at an AWS Elemental MediaConnect flow owned by another AWS account).',
    ),
  ),
  Status: type(StatusSchema).and(type('unknown').describe('The current status of the flow.')),
  'Maintenance?': type(MaintenanceSchema).and('unknown'),
})
  .describe('Provides a summary of a flow, including its ARN, Availability Zone, and source type.')
  .configure({ ref: 'ListedFlow' })

export type ListedFlow = typeof ListedFlowSchema.infer

export const ListOfListedFlowSchema = type(ListedFlowSchema)
  .array()
  .configure({ ref: '__listOfListedFlow' })

export type ListOfListedFlow = typeof ListOfListedFlowSchema.infer

export const ListFlowsResponseSchema = type({
  'Flows?': type(ListOfListedFlowSchema).and(type('unknown').describe('A list of flow summaries.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListFlows request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows request a second time and specify the NextToken value.',
    ),
  ),
}).configure({ ref: 'ListFlowsResponse' })

export type ListFlowsResponse = typeof ListFlowsResponseSchema.infer

export const ListedGatewayInstanceSchema = type({
  GatewayArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the gateway.'),
  ),
  GatewayInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
  InstanceId: type(StringSchema).and(
    type('unknown').describe(
      'The managed instance ID generated by the SSM install. This will begin with "mi-".',
    ),
  ),
  'InstanceState?': type(InstanceStateSchema).and(
    type('unknown').describe('The status of the instance.'),
  ),
})
  .describe('Provides a summary of an instance.')
  .configure({ ref: 'ListedGatewayInstance' })

export type ListedGatewayInstance = typeof ListedGatewayInstanceSchema.infer

export const ListOfListedGatewayInstanceSchema = type(ListedGatewayInstanceSchema)
  .array()
  .configure({ ref: '__listOfListedGatewayInstance' })

export type ListOfListedGatewayInstance = typeof ListOfListedGatewayInstanceSchema.infer

export const ListGatewayInstancesResponseSchema = type({
  'Instances?': type(ListOfListedGatewayInstanceSchema).and(
    type('unknown').describe('A list of instance summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListInstances request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListInstances request a second time and specify the NextToken value.',
    ),
  ),
}).configure({ ref: 'ListGatewayInstancesResponse' })

export type ListGatewayInstancesResponse = typeof ListGatewayInstancesResponseSchema.infer

export const ListedGatewaySchema = type({
  GatewayArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the gateway.'),
  ),
  GatewayState: type(GatewayStateSchema).and('unknown'),
  Name: type(StringSchema).and(type('unknown').describe('The name of the gateway.')),
})
  .describe('Provides a summary of a gateway, including its name, ARN, and status.')
  .configure({ ref: 'ListedGateway' })

export type ListedGateway = typeof ListedGatewaySchema.infer

export const ListOfListedGatewaySchema = type(ListedGatewaySchema)
  .array()
  .configure({ ref: '__listOfListedGateway' })

export type ListOfListedGateway = typeof ListOfListedGatewaySchema.infer

export const ListGatewaysResponseSchema = type({
  'Gateways?': type(ListOfListedGatewaySchema).and(
    type('unknown').describe('A list of gateway summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListGateways request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListGateways request a second time and specify the NextToken value.',
    ),
  ),
}).configure({ ref: 'ListGatewaysResponse' })

export type ListGatewaysResponse = typeof ListGatewaysResponseSchema.infer

export const ListOfOfferingSchema = type(OfferingSchema)
  .array()
  .configure({ ref: '__listOfOffering' })

export type ListOfOffering = typeof ListOfOfferingSchema.infer

export const ListOfferingsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListOfferings request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value.',
    ),
  ),
  'Offerings?': type(ListOfOfferingSchema).and(
    type('unknown').describe(
      'A list of offerings that are available to this account in the current AWS Region.',
    ),
  ),
}).configure({ ref: 'ListOfferingsResponse' })

export type ListOfferingsResponse = typeof ListOfferingsResponseSchema.infer

export const ListOfReservationSchema = type(ReservationSchema)
  .array()
  .configure({ ref: '__listOfReservation' })

export type ListOfReservation = typeof ListOfReservationSchema.infer

export const ListReservationsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that identifies which batch of results that you want to see. For example, you submit a ListReservations request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListReservations request a second time and specify the NextToken value.',
    ),
  ),
  'Reservations?': type(ListOfReservationSchema).and(
    type('unknown').describe(
      'A list of all reservations that have been purchased by this account in the current AWS Region.',
    ),
  ),
}).configure({ ref: 'ListReservationsResponse' })

export type ListReservationsResponse = typeof ListReservationsResponseSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema }).configure({
  ref: '__mapOf__string',
})

export type MapOfString = typeof MapOfStringSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PurchaseOfferingResponseSchema = type({
  'Reservation?': type(ReservationSchema).and('unknown'),
}).configure({ ref: 'PurchaseOfferingResponse' })

export type PurchaseOfferingResponse = typeof PurchaseOfferingResponseSchema.infer

export const RemoveBridgeOutputResponseSchema = type({
  'BridgeArn?': type(StringSchema).and('unknown'),
  'OutputName?': type(StringSchema).and('unknown'),
}).configure({ ref: 'RemoveBridgeOutputResponse' })

export type RemoveBridgeOutputResponse = typeof RemoveBridgeOutputResponseSchema.infer

export const RemoveBridgeSourceResponseSchema = type({
  'BridgeArn?': type(StringSchema).and('unknown'),
  'SourceName?': type(StringSchema).and('unknown'),
}).configure({ ref: 'RemoveBridgeSourceResponse' })

export type RemoveBridgeSourceResponse = typeof RemoveBridgeSourceResponseSchema.infer

export const RemoveFlowMediaStreamResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow.'),
  ),
  'MediaStreamName?': type(StringSchema).and(
    type('unknown').describe('The name of the media stream that was removed.'),
  ),
}).configure({ ref: 'RemoveFlowMediaStreamResponse' })

export type RemoveFlowMediaStreamResponse = typeof RemoveFlowMediaStreamResponseSchema.infer

export const RemoveFlowOutputResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that is associated with the output you removed.'),
  ),
  'OutputArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the output that was removed.'),
  ),
}).configure({ ref: 'RemoveFlowOutputResponse' })

export type RemoveFlowOutputResponse = typeof RemoveFlowOutputResponseSchema.infer

export const RemoveFlowSourceResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that is associated with the source you removed.'),
  ),
  'SourceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the source that was removed.'),
  ),
}).configure({ ref: 'RemoveFlowSourceResponse' })

export type RemoveFlowSourceResponse = typeof RemoveFlowSourceResponseSchema.infer

export const RemoveFlowVpcInterfaceResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the flow that is associated with the VPC interface you removed.',
    ),
  ),
  'NonDeletedNetworkInterfaceIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'IDs of network interfaces associated with the removed VPC interface that Media Connect was unable to remove.',
    ),
  ),
  'VpcInterfaceName?': type(StringSchema).and(
    type('unknown').describe('The name of the VPC interface that was removed.'),
  ),
}).configure({ ref: 'RemoveFlowVpcInterfaceResponse' })

export type RemoveFlowVpcInterfaceResponse = typeof RemoveFlowVpcInterfaceResponseSchema.infer

export const RevokeFlowEntitlementResponseSchema = type({
  'EntitlementArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the entitlement that was revoked.'),
  ),
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that the entitlement was revoked from.'),
  ),
}).configure({ ref: 'RevokeFlowEntitlementResponse' })

export type RevokeFlowEntitlementResponse = typeof RevokeFlowEntitlementResponseSchema.infer

export const StartFlowResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that you started.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe('The status of the flow when the StartFlow process begins.'),
  ),
}).configure({ ref: 'StartFlowResponse' })

export type StartFlowResponse = typeof StartFlowResponseSchema.infer

export const StopFlowResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that you stopped.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe('The status of the flow when the StopFlow process begins.'),
  ),
}).configure({ ref: 'StopFlowResponse' })

export type StopFlowResponse = typeof StopFlowResponseSchema.infer

export const UpdateBridgeResponseSchema = type({
  'Bridge?': type(BridgeSchema).and('unknown'),
}).configure({ ref: 'UpdateBridgeResponse' })

export type UpdateBridgeResponse = typeof UpdateBridgeResponseSchema.infer

export const UpdateBridgeOutputResponseSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the bridge.'),
  ),
  'Output?': type(BridgeOutputSchema).and(type('unknown').describe('The output that you updated.')),
}).configure({ ref: 'UpdateBridgeOutputResponse' })

export type UpdateBridgeOutputResponse = typeof UpdateBridgeOutputResponseSchema.infer

export const UpdateBridgeSourceResponseSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the bridge.'),
  ),
  'Source?': type(BridgeSourceSchema).and('unknown'),
}).configure({ ref: 'UpdateBridgeSourceResponse' })

export type UpdateBridgeSourceResponse = typeof UpdateBridgeSourceResponseSchema.infer

export const DesiredStateSchema = type("'ACTIVE' | 'STANDBY' | 'DELETED'").configure({
  ref: 'DesiredState',
})

export type DesiredState = typeof DesiredStateSchema.infer

export const UpdateBridgeStateResponseSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the bridge.'),
  ),
  'DesiredState?': type(DesiredStateSchema).and(
    type('unknown').describe('The state of the bridge. ACTIVE or STANDBY.'),
  ),
}).configure({ ref: 'UpdateBridgeStateResponse' })

export type UpdateBridgeStateResponse = typeof UpdateBridgeStateResponseSchema.infer

export const UpdateFlowResponseSchema = type({
  'Flow?': type(FlowSchema).and('unknown'),
}).configure({ ref: 'UpdateFlowResponse' })

export type UpdateFlowResponse = typeof UpdateFlowResponseSchema.infer

export const UpdateFlowEntitlementResponseSchema = type({
  'Entitlement?': type(EntitlementSchema).and(
    type('unknown').describe('The new configuration of the entitlement that you updated.'),
  ),
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that this entitlement was granted on.'),
  ),
}).configure({ ref: 'UpdateFlowEntitlementResponse' })

export type UpdateFlowEntitlementResponse = typeof UpdateFlowEntitlementResponseSchema.infer

export const UpdateFlowMediaStreamResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the flow that is associated with the media stream that you updated.',
    ),
  ),
  'MediaStream?': type(MediaStreamSchema).and(
    type('unknown').describe('The media stream that you updated.'),
  ),
}).configure({ ref: 'UpdateFlowMediaStreamResponse' })

export type UpdateFlowMediaStreamResponse = typeof UpdateFlowMediaStreamResponseSchema.infer

export const UpdateFlowOutputResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that is associated with the updated output.'),
  ),
  'Output?': type(OutputSchema).and(
    type('unknown').describe('The new settings of the output that you updated.'),
  ),
}).configure({ ref: 'UpdateFlowOutputResponse' })

export type UpdateFlowOutputResponse = typeof UpdateFlowOutputResponseSchema.infer

export const UpdateFlowSourceResponseSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the flow that you want to update.'),
  ),
  'Source?': type(SourceSchema).and(
    type('unknown').describe('The settings for the source of the flow.'),
  ),
}).configure({ ref: 'UpdateFlowSourceResponse' })

export type UpdateFlowSourceResponse = typeof UpdateFlowSourceResponseSchema.infer

export const UpdateGatewayInstanceResponseSchema = type({
  'BridgePlacement?': type(BridgePlacementSchema).and(
    type('unknown').describe(
      'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
    ),
  ),
  'GatewayInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance.'),
  ),
}).configure({ ref: 'UpdateGatewayInstanceResponse' })

export type UpdateGatewayInstanceResponse = typeof UpdateGatewayInstanceResponseSchema.infer

export const ListOfAddBridgeOutputRequestSchema = type(AddBridgeOutputRequestSchema)
  .array()
  .configure({ ref: '__listOfAddBridgeOutputRequest' })

export type ListOfAddBridgeOutputRequest = typeof ListOfAddBridgeOutputRequestSchema.infer

export const AddBridgeOutputsRequestSchema = type({
  Outputs: type(ListOfAddBridgeOutputRequestSchema).and(
    type('unknown').describe('The outputs that you want to add to this bridge.'),
  ),
})
  .describe('A request to add outputs to the specified bridge.')
  .configure({ ref: 'AddBridgeOutputsRequest' })

export type AddBridgeOutputsRequest = typeof AddBridgeOutputsRequestSchema.infer

export const ListOfAddBridgeSourceRequestSchema = type(AddBridgeSourceRequestSchema)
  .array()
  .configure({ ref: '__listOfAddBridgeSourceRequest' })

export type ListOfAddBridgeSourceRequest = typeof ListOfAddBridgeSourceRequestSchema.infer

export const AddBridgeSourcesRequestSchema = type({
  Sources: type(ListOfAddBridgeSourceRequestSchema).and(
    type('unknown').describe('The sources that you want to add to this bridge.'),
  ),
})
  .describe('A request to add sources to the specified bridge.')
  .configure({ ref: 'AddBridgeSourcesRequest' })

export type AddBridgeSourcesRequest = typeof AddBridgeSourcesRequestSchema.infer

export const AddEgressGatewayBridgeRequestSchema = type({
  MaxBitrate: type(IntegerSchema).and(
    type('unknown').describe('The maximum expected bitrate (in bps).'),
  ),
}).configure({ ref: 'AddEgressGatewayBridgeRequest' })

export type AddEgressGatewayBridgeRequest = typeof AddEgressGatewayBridgeRequestSchema.infer

export const ListOfAddMediaStreamRequestSchema = type(AddMediaStreamRequestSchema)
  .array()
  .configure({ ref: '__listOfAddMediaStreamRequest' })

export type ListOfAddMediaStreamRequest = typeof ListOfAddMediaStreamRequestSchema.infer

export const AddFlowMediaStreamsRequestSchema = type({
  MediaStreams: type(ListOfAddMediaStreamRequestSchema).and(
    type('unknown').describe('The media streams that you want to add to the flow.'),
  ),
})
  .describe('A request to add media streams to the flow.')
  .configure({ ref: 'AddFlowMediaStreamsRequest' })

export type AddFlowMediaStreamsRequest = typeof AddFlowMediaStreamsRequestSchema.infer

export const ListOfAddOutputRequestSchema = type(AddOutputRequestSchema)
  .array()
  .configure({ ref: '__listOfAddOutputRequest' })

export type ListOfAddOutputRequest = typeof ListOfAddOutputRequestSchema.infer

export const AddFlowOutputsRequestSchema = type({
  Outputs: type(ListOfAddOutputRequestSchema).and(
    type('unknown').describe('A list of outputs that you want to add.'),
  ),
})
  .describe('A request to add outputs to the specified flow.')
  .configure({ ref: 'AddFlowOutputsRequest' })

export type AddFlowOutputsRequest = typeof AddFlowOutputsRequestSchema.infer

export const ListOfSetSourceRequestSchema = type(SetSourceRequestSchema)
  .array()
  .configure({ ref: '__listOfSetSourceRequest' })

export type ListOfSetSourceRequest = typeof ListOfSetSourceRequestSchema.infer

export const AddFlowSourcesRequestSchema = type({
  Sources: type(ListOfSetSourceRequestSchema).and(
    type('unknown').describe('A list of sources that you want to add.'),
  ),
})
  .describe('A request to add sources to the flow.')
  .configure({ ref: 'AddFlowSourcesRequest' })

export type AddFlowSourcesRequest = typeof AddFlowSourcesRequestSchema.infer

export const ListOfVpcInterfaceRequestSchema = type(VpcInterfaceRequestSchema)
  .array()
  .configure({ ref: '__listOfVpcInterfaceRequest' })

export type ListOfVpcInterfaceRequest = typeof ListOfVpcInterfaceRequestSchema.infer

export const AddFlowVpcInterfacesRequestSchema = type({
  VpcInterfaces: type(ListOfVpcInterfaceRequestSchema).and(
    type('unknown').describe('A list of VPC interfaces that you want to add.'),
  ),
})
  .describe('A request to add VPC interfaces to the flow.')
  .configure({ ref: 'AddFlowVpcInterfacesRequest' })

export type AddFlowVpcInterfacesRequest = typeof AddFlowVpcInterfacesRequestSchema.infer

export const AddIngressGatewayBridgeRequestSchema = type({
  MaxBitrate: type(IntegerSchema).and(
    type('unknown').describe('The maximum expected bitrate (in bps).'),
  ),
  MaxOutputs: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of expected outputs.'),
  ),
}).configure({ ref: 'AddIngressGatewayBridgeRequest' })

export type AddIngressGatewayBridgeRequest = typeof AddIngressGatewayBridgeRequestSchema.infer

export const AddMaintenanceSchema = type({
  MaintenanceDay: type(MaintenanceDaySchema).and(
    type('unknown').describe(
      'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
    ),
  ),
  MaintenanceStartHour: type(StringSchema).and(
    type('unknown').describe(
      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
    ),
  ),
})
  .describe('Create maintenance setting for a flow')
  .configure({ ref: 'AddMaintenance' })

export type AddMaintenance = typeof AddMaintenanceSchema.infer

export const CreateBridgeRequestSchema = type({
  'EgressGatewayBridge?': type(AddEgressGatewayBridgeRequestSchema).and(
    type('unknown').describe(
      'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
    ),
  ),
  'IngressGatewayBridge?': type(AddIngressGatewayBridgeRequestSchema).and(
    type('unknown').describe(
      'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the bridge. This name can not be modified after the bridge is created.',
    ),
  ),
  'Outputs?': type(ListOfAddBridgeOutputRequestSchema).and(
    type('unknown').describe('The outputs that you want to add to this bridge.'),
  ),
  PlacementArn: type(StringSchema).and(
    type('unknown').describe('The bridge placement Amazon Resource Number (ARN).'),
  ),
  'SourceFailoverConfig?': type(FailoverConfigSchema).and(
    type('unknown').describe('The settings for source failover.'),
  ),
  Sources: type(ListOfAddBridgeSourceRequestSchema).and(
    type('unknown').describe('The sources that you want to add to this bridge.'),
  ),
})
  .describe('Creates a new bridge. The request must include one source.')
  .configure({ ref: 'CreateBridgeRequest' })

export type CreateBridgeRequest = typeof CreateBridgeRequestSchema.infer

export const ListOfGrantEntitlementRequestSchema = type(GrantEntitlementRequestSchema)
  .array()
  .configure({ ref: '__listOfGrantEntitlementRequest' })

export type ListOfGrantEntitlementRequest = typeof ListOfGrantEntitlementRequestSchema.infer

export const CreateFlowRequestSchema = type({
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
    ),
  ),
  'Entitlements?': type(ListOfGrantEntitlementRequestSchema).and(
    type('unknown').describe('The entitlements that you want to grant on a flow.'),
  ),
  'MediaStreams?': type(ListOfAddMediaStreamRequestSchema).and(
    type('unknown').describe(
      'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
    ),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the flow.')),
  'Outputs?': type(ListOfAddOutputRequestSchema).and(
    type('unknown').describe('The outputs that you want to add to this flow.'),
  ),
  'Source?': type(SetSourceRequestSchema).and('unknown'),
  'SourceFailoverConfig?': type(FailoverConfigSchema).and('unknown'),
  'Sources?': type(ListOfSetSourceRequestSchema).and('unknown'),
  'VpcInterfaces?': type(ListOfVpcInterfaceRequestSchema).and(
    type('unknown').describe('The VPC interfaces you want on the flow.'),
  ),
  'Maintenance?': type(AddMaintenanceSchema).and('unknown'),
})
  .describe(
    'Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).',
  )
  .configure({ ref: 'CreateFlowRequest' })

export type CreateFlowRequest = typeof CreateFlowRequestSchema.infer

export const CreateGatewayRequestSchema = type({
  EgressCidrBlocks: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the gateway. This name can not be modified after the gateway is created.',
    ),
  ),
  Networks: type(ListOfGatewayNetworkSchema).and(
    type('unknown').describe('The list of networks that you want to add.'),
  ),
})
  .describe('Creates a new gateway. The request must include at least one network (up to 4).')
  .configure({ ref: 'CreateGatewayRequest' })

export type CreateGatewayRequest = typeof CreateGatewayRequestSchema.infer

export const DeleteBridgeRequestSchema = type({}).configure({ ref: 'DeleteBridgeRequest' })

export type DeleteBridgeRequest = typeof DeleteBridgeRequestSchema.infer

export const DeleteFlowRequestSchema = type({}).configure({ ref: 'DeleteFlowRequest' })

export type DeleteFlowRequest = typeof DeleteFlowRequestSchema.infer

export const DeleteGatewayRequestSchema = type({}).configure({ ref: 'DeleteGatewayRequest' })

export type DeleteGatewayRequest = typeof DeleteGatewayRequestSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: '__boolean' })

export type Boolean = typeof BooleanSchema.infer

export const DeregisterGatewayInstanceRequestSchema = type({}).configure({
  ref: 'DeregisterGatewayInstanceRequest',
})

export type DeregisterGatewayInstanceRequest = typeof DeregisterGatewayInstanceRequestSchema.infer

export const DescribeBridgeRequestSchema = type({}).configure({ ref: 'DescribeBridgeRequest' })

export type DescribeBridgeRequest = typeof DescribeBridgeRequestSchema.infer

export const DescribeFlowRequestSchema = type({}).configure({ ref: 'DescribeFlowRequest' })

export type DescribeFlowRequest = typeof DescribeFlowRequestSchema.infer

export const DescribeGatewayInstanceRequestSchema = type({}).configure({
  ref: 'DescribeGatewayInstanceRequest',
})

export type DescribeGatewayInstanceRequest = typeof DescribeGatewayInstanceRequestSchema.infer

export const DescribeGatewayRequestSchema = type({}).configure({ ref: 'DescribeGatewayRequest' })

export type DescribeGatewayRequest = typeof DescribeGatewayRequestSchema.infer

export const DescribeOfferingRequestSchema = type({}).configure({ ref: 'DescribeOfferingRequest' })

export type DescribeOfferingRequest = typeof DescribeOfferingRequestSchema.infer

export const DescribeReservationRequestSchema = type({}).configure({
  ref: 'DescribeReservationRequest',
})

export type DescribeReservationRequest = typeof DescribeReservationRequestSchema.infer

export const GrantFlowEntitlementsRequestSchema = type({
  Entitlements: type(ListOfGrantEntitlementRequestSchema).and(
    type('unknown').describe('The list of entitlements that you want to grant.'),
  ),
})
  .describe('A request to grant entitlements on a flow.')
  .configure({ ref: 'GrantFlowEntitlementsRequest' })

export type GrantFlowEntitlementsRequest = typeof GrantFlowEntitlementsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListBridgesRequestSchema = type({}).configure({ ref: 'ListBridgesRequest' })

export type ListBridgesRequest = typeof ListBridgesRequestSchema.infer

export const ListEntitlementsRequestSchema = type({}).configure({ ref: 'ListEntitlementsRequest' })

export type ListEntitlementsRequest = typeof ListEntitlementsRequestSchema.infer

export const ListFlowsRequestSchema = type({}).configure({ ref: 'ListFlowsRequest' })

export type ListFlowsRequest = typeof ListFlowsRequestSchema.infer

export const ListGatewayInstancesRequestSchema = type({}).configure({
  ref: 'ListGatewayInstancesRequest',
})

export type ListGatewayInstancesRequest = typeof ListGatewayInstancesRequestSchema.infer

export const ListGatewaysRequestSchema = type({}).configure({ ref: 'ListGatewaysRequest' })

export type ListGatewaysRequest = typeof ListGatewaysRequestSchema.infer

export const ListOfferingsRequestSchema = type({}).configure({ ref: 'ListOfferingsRequest' })

export type ListOfferingsRequest = typeof ListOfferingsRequestSchema.infer

export const ListReservationsRequestSchema = type({}).configure({ ref: 'ListReservationsRequest' })

export type ListReservationsRequest = typeof ListReservationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PurchaseOfferingRequestSchema = type({
  ReservationName: type(StringSchema).and(
    type('unknown').describe('The name that you want to use for the reservation.'),
  ),
  Start: type(StringSchema).and(
    type('unknown').describe(
      "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
    ),
  ),
})
  .describe('A request to purchase a offering.')
  .configure({ ref: 'PurchaseOfferingRequest' })

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequestSchema.infer

export const RemoveBridgeOutputRequestSchema = type({}).configure({
  ref: 'RemoveBridgeOutputRequest',
})

export type RemoveBridgeOutputRequest = typeof RemoveBridgeOutputRequestSchema.infer

export const RemoveBridgeSourceRequestSchema = type({}).configure({
  ref: 'RemoveBridgeSourceRequest',
})

export type RemoveBridgeSourceRequest = typeof RemoveBridgeSourceRequestSchema.infer

export const RemoveFlowMediaStreamRequestSchema = type({}).configure({
  ref: 'RemoveFlowMediaStreamRequest',
})

export type RemoveFlowMediaStreamRequest = typeof RemoveFlowMediaStreamRequestSchema.infer

export const RemoveFlowOutputRequestSchema = type({}).configure({ ref: 'RemoveFlowOutputRequest' })

export type RemoveFlowOutputRequest = typeof RemoveFlowOutputRequestSchema.infer

export const RemoveFlowSourceRequestSchema = type({}).configure({ ref: 'RemoveFlowSourceRequest' })

export type RemoveFlowSourceRequest = typeof RemoveFlowSourceRequestSchema.infer

export const RemoveFlowVpcInterfaceRequestSchema = type({}).configure({
  ref: 'RemoveFlowVpcInterfaceRequest',
})

export type RemoveFlowVpcInterfaceRequest = typeof RemoveFlowVpcInterfaceRequestSchema.infer

export const RevokeFlowEntitlementRequestSchema = type({}).configure({
  ref: 'RevokeFlowEntitlementRequest',
})

export type RevokeFlowEntitlementRequest = typeof RevokeFlowEntitlementRequestSchema.infer

export const StartFlowRequestSchema = type({}).configure({ ref: 'StartFlowRequest' })

export type StartFlowRequest = typeof StartFlowRequestSchema.infer

export const StopFlowRequestSchema = type({}).configure({ ref: 'StopFlowRequest' })

export type StopFlowRequest = typeof StopFlowRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
})
  .describe(
    'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  )
  .configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateBridgeFlowSourceRequestSchema = type({
  'FlowArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the cloud flow to use as a source of this bridge.'),
  ),
  'FlowVpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe('The name of the VPC interface attachment to use for this source.'),
  ),
})
  .describe('Update the flow source of the bridge.')
  .configure({ ref: 'UpdateBridgeFlowSourceRequest' })

export type UpdateBridgeFlowSourceRequest = typeof UpdateBridgeFlowSourceRequestSchema.infer

export const UpdateBridgeNetworkOutputRequestSchema = type({
  'IpAddress?': type(StringSchema).and(type('unknown').describe('The network output IP Address.')),
  'NetworkName?': type(StringSchema).and(
    type('unknown').describe("The network output's gateway network name."),
  ),
  'Port?': type(IntegerSchema).and(type('unknown').describe('The network output port.')),
  'Protocol?': type(ProtocolSchema).and(type('unknown').describe('The network output protocol.')),
  'Ttl?': type(IntegerSchema).and(type('unknown').describe('The network output TTL.')),
})
  .describe('Update an existing network output.')
  .configure({ ref: 'UpdateBridgeNetworkOutputRequest' })

export type UpdateBridgeNetworkOutputRequest = typeof UpdateBridgeNetworkOutputRequestSchema.infer

export const UpdateBridgeNetworkSourceRequestSchema = type({
  'MulticastIp?': type(StringSchema).and(
    type('unknown').describe('The network source multicast IP.'),
  ),
  'NetworkName?': type(StringSchema).and(
    type('unknown').describe("The network source's gateway network name."),
  ),
  'Port?': type(IntegerSchema).and(type('unknown').describe('The network source port.')),
  'Protocol?': type(ProtocolSchema).and(type('unknown').describe('The network source protocol.')),
})
  .describe('Update the network source of the bridge.')
  .configure({ ref: 'UpdateBridgeNetworkSourceRequest' })

export type UpdateBridgeNetworkSourceRequest = typeof UpdateBridgeNetworkSourceRequestSchema.infer

export const UpdateBridgeOutputRequestSchema = type({
  'NetworkOutput?': type(UpdateBridgeNetworkOutputRequestSchema).and('unknown'),
})
  .describe('The fields that you want to update in the bridge output.')
  .configure({ ref: 'UpdateBridgeOutputRequest' })

export type UpdateBridgeOutputRequest = typeof UpdateBridgeOutputRequestSchema.infer

export const UpdateEgressGatewayBridgeRequestSchema = type({
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe('Update an existing egress-type bridge.'),
  ),
}).configure({ ref: 'UpdateEgressGatewayBridgeRequest' })

export type UpdateEgressGatewayBridgeRequest = typeof UpdateEgressGatewayBridgeRequestSchema.infer

export const UpdateIngressGatewayBridgeRequestSchema = type({
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe('The maximum expected bitrate (in bps).'),
  ),
  'MaxOutputs?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of expected outputs.'),
  ),
}).configure({ ref: 'UpdateIngressGatewayBridgeRequest' })

export type UpdateIngressGatewayBridgeRequest = typeof UpdateIngressGatewayBridgeRequestSchema.infer

export const UpdateFailoverConfigSchema = type({
  'FailoverMode?': type(FailoverModeSchema).and(
    type('unknown').describe(
      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
    ),
  ),
  'RecoveryWindow?': type(IntegerSchema).and(
    type('unknown').describe('Recovery window time to look for dash-7 packets'),
  ),
  'SourcePriority?': type(SourcePrioritySchema).and(
    type('unknown').describe(
      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
    ),
  ),
  'State?': type(StateSchema).and('unknown'),
})
  .describe('The settings for source failover.')
  .configure({ ref: 'UpdateFailoverConfig' })

export type UpdateFailoverConfig = typeof UpdateFailoverConfigSchema.infer

export const UpdateBridgeRequestSchema = type({
  'EgressGatewayBridge?': type(UpdateEgressGatewayBridgeRequestSchema).and('unknown'),
  'IngressGatewayBridge?': type(UpdateIngressGatewayBridgeRequestSchema).and('unknown'),
  'SourceFailoverConfig?': type(UpdateFailoverConfigSchema).and('unknown'),
})
  .describe('A request to update the bridge.')
  .configure({ ref: 'UpdateBridgeRequest' })

export type UpdateBridgeRequest = typeof UpdateBridgeRequestSchema.infer

export const UpdateBridgeSourceRequestSchema = type({
  'FlowSource?': type(UpdateBridgeFlowSourceRequestSchema).and('unknown'),
  'NetworkSource?': type(UpdateBridgeNetworkSourceRequestSchema).and('unknown'),
})
  .describe('The fields that you want to update in the bridge source.')
  .configure({ ref: 'UpdateBridgeSourceRequest' })

export type UpdateBridgeSourceRequest = typeof UpdateBridgeSourceRequestSchema.infer

export const UpdateBridgeStateRequestSchema = type({
  DesiredState: type(DesiredStateSchema).and('unknown'),
})
  .describe('A request to update the bridge state.')
  .configure({ ref: 'UpdateBridgeStateRequest' })

export type UpdateBridgeStateRequest = typeof UpdateBridgeStateRequestSchema.infer

export const UpdateEncryptionSchema = type({
  'Algorithm?': type(AlgorithmSchema).and(
    type('unknown').describe(
      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
    ),
  ),
  'ConstantInitializationVector?': type(StringSchema).and(
    type('unknown').describe(
      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
    ),
  ),
  'DeviceId?': type(StringSchema).and(
    type('unknown').describe(
      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
  'KeyType?': type(KeyTypeSchema).and(
    type('unknown').describe(
      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
    ),
  ),
  'Region?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
    ),
  ),
  'SecretArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe(
      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
    ),
  ),
})
  .describe('Information about the encryption of the flow.')
  .configure({ ref: 'UpdateEncryption' })

export type UpdateEncryption = typeof UpdateEncryptionSchema.infer

export const UpdateFlowEntitlementRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
    ),
  ),
  'Encryption?': type(UpdateEncryptionSchema).and(
    type('unknown').describe(
      'The type of encryption that will be used on the output associated with this entitlement. Allowable encryption types: static-key, speke.',
    ),
  ),
  'EntitlementStatus?': type(EntitlementStatusSchema).and(
    type('unknown').describe(
      'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
    ),
  ),
  'Subscribers?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
    ),
  ),
})
  .describe('The entitlement fields that you want to update.')
  .configure({ ref: 'UpdateFlowEntitlementRequest' })

export type UpdateFlowEntitlementRequest = typeof UpdateFlowEntitlementRequestSchema.infer

export const UpdateFlowMediaStreamRequestSchema = type({
  'Attributes?': type(MediaStreamAttributesRequestSchema).and(
    type('unknown').describe('The attributes that you want to assign to the media stream.'),
  ),
  'ClockRate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
    ),
  ),
  'Description?': type(StringSchema).and(type('unknown').describe('Description')),
  'MediaStreamType?': type(MediaStreamTypeSchema).and(
    type('unknown').describe('The type of media stream.'),
  ),
  'VideoFormat?': type(StringSchema).and(type('unknown').describe('The resolution of the video.')),
})
  .describe('The fields that you want to update in the media stream.')
  .configure({ ref: 'UpdateFlowMediaStreamRequest' })

export type UpdateFlowMediaStreamRequest = typeof UpdateFlowMediaStreamRequestSchema.infer

export const UpdateFlowOutputRequestSchema = type({
  'CidrAllowList?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
    ),
  ),
  'Destination?': type(StringSchema).and(
    type('unknown').describe('The IP address where you want to send the output.'),
  ),
  'Encryption?': type(UpdateEncryptionSchema).and(
    type('unknown').describe(
      'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
    ),
  ),
  'MaxLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
    ),
  ),
  'MediaStreamOutputConfigurations?': type(ListOfMediaStreamOutputConfigurationRequestSchema).and(
    type('unknown').describe(
      'The media streams that are associated with the output, and the parameters for those associations.',
    ),
  ),
  'MinLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
    ),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port to use when content is distributed to this output.'),
  ),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe('The protocol to use for the output.'),
  ),
  'RemoteId?': type(StringSchema).and(
    type('unknown').describe('The remote ID for the Zixi-pull stream.'),
  ),
  'SenderControlPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
    ),
  ),
  'SenderIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow communicates with to initiate connection with the sender.',
    ),
  ),
  'SmoothingLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
    ),
  ),
  'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe('The name of the VPC interface attachment to use for this output.'),
  ),
})
  .describe('The fields that you want to update in the output.')
  .configure({ ref: 'UpdateFlowOutputRequest' })

export type UpdateFlowOutputRequest = typeof UpdateFlowOutputRequestSchema.infer

export const UpdateMaintenanceSchema = type({
  'MaintenanceDay?': type(MaintenanceDaySchema).and(
    type('unknown').describe(
      'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
    ),
  ),
  'MaintenanceScheduledDate?': type(StringSchema).and(
    type('unknown').describe(
      'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
    ),
  ),
  'MaintenanceStartHour?': type(StringSchema).and(
    type('unknown').describe(
      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
    ),
  ),
})
  .describe('Update maintenance setting for a flow')
  .configure({ ref: 'UpdateMaintenance' })

export type UpdateMaintenance = typeof UpdateMaintenanceSchema.infer

export const UpdateFlowRequestSchema = type({
  'SourceFailoverConfig?': type(UpdateFailoverConfigSchema).and('unknown'),
  'Maintenance?': type(UpdateMaintenanceSchema).and('unknown'),
})
  .describe('A request to update flow.')
  .configure({ ref: 'UpdateFlowRequest' })

export type UpdateFlowRequest = typeof UpdateFlowRequestSchema.infer

export const UpdateGatewayBridgeSourceRequestSchema = type({
  'BridgeArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the bridge feeding this flow.'),
  ),
  'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
    type('unknown').describe(
      'The name of the VPC interface attachment to use for this bridge source.',
    ),
  ),
})
  .describe('The source configuration for cloud flows receiving a stream from a bridge.')
  .configure({ ref: 'UpdateGatewayBridgeSourceRequest' })

export type UpdateGatewayBridgeSourceRequest = typeof UpdateGatewayBridgeSourceRequestSchema.infer

export const UpdateFlowSourceRequestSchema = type({
  'Decryption?': type(UpdateEncryptionSchema).and(
    type('unknown').describe(
      'The type of encryption used on the content ingested from this source. Allowable encryption types: static-key.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
    ),
  ),
  'EntitlementArn?': type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
    ),
  ),
  'IngestPort?': type(IntegerSchema).and(
    type('unknown').describe('The port that the flow will be listening on for incoming content.'),
  ),
  'MaxBitrate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
    ),
  ),
  'MaxLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
    ),
  ),
  'MaxSyncBuffer?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size of the buffer (in milliseconds) to use to sync incoming source data.',
    ),
  ),
  'MediaStreamSourceConfigurations?': type(ListOfMediaStreamSourceConfigurationRequestSchema).and(
    type('unknown').describe(
      'The media streams that are associated with the source, and the parameters for those associations.',
    ),
  ),
  'MinLatency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
    ),
  ),
  'Protocol?': type(ProtocolSchema).and(
    type('unknown').describe('The protocol that is used by the source.'),
  ),
  'SenderControlPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
    ),
  ),
  'SenderIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the flow communicates with to initiate connection with the sender.',
    ),
  ),
  'SourceListenerAddress?': type(StringSchema).and(
    type('unknown').describe('Source IP or domain name for SRT-caller protocol.'),
  ),
  'SourceListenerPort?': type(IntegerSchema).and(
    type('unknown').describe('Source port for SRT-caller protocol.'),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
    ),
  ),
  'VpcInterfaceName?': type(StringSchema).and(
    type('unknown').describe('The name of the VPC interface to use for this source.'),
  ),
  'WhitelistCidr?': type(StringSchema).and(
    type('unknown').describe(
      'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    ),
  ),
  'GatewayBridgeSource?': type(UpdateGatewayBridgeSourceRequestSchema).and(
    type('unknown').describe(
      'The source configuration for cloud flows receiving a stream from a bridge.',
    ),
  ),
})
  .describe('A request to update the source of a flow.')
  .configure({ ref: 'UpdateFlowSourceRequest' })

export type UpdateFlowSourceRequest = typeof UpdateFlowSourceRequestSchema.infer

export const UpdateGatewayInstanceRequestSchema = type({
  'BridgePlacement?': type(BridgePlacementSchema).and(
    type('unknown').describe(
      'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
    ),
  ),
})
  .describe('A request to update gateway instance state.')
  .configure({ ref: 'UpdateGatewayInstanceRequest' })

export type UpdateGatewayInstanceRequest = typeof UpdateGatewayInstanceRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
