import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const BridgeFlowOutputSchema = z
  .object({
    FlowArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the cloud flow.' }),
    ),
    FlowSourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flow source.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: "The name of the bridge's output." }),
    ),
  })
  .meta({ description: 'The output of the bridge. A flow output is delivered to the AWS cloud.' })

export type BridgeFlowOutput = z.infer<typeof BridgeFlowOutputSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ProtocolSchema = z.enum([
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
])

export type Protocol = z.infer<typeof ProtocolSchema>

export const BridgeNetworkOutputSchema = z
  .object({
    IpAddress: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The network output IP Address.' }),
    ),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The network output name.' })),
    NetworkName: z.intersection(
      StringSchema,
      z.any().meta({ description: "The network output's gateway network name." }),
    ),
    Port: z.intersection(IntegerSchema, z.any().meta({ description: 'The network output port.' })),
    Protocol: z.intersection(
      ProtocolSchema,
      z.any().meta({ description: 'The network output protocol.' }),
    ),
    Ttl: z.intersection(IntegerSchema, z.any().meta({ description: 'The network output TTL.' })),
  })
  .meta({
    description: 'The output of the bridge. A network output is delivered to your premises.',
  })

export type BridgeNetworkOutput = z.infer<typeof BridgeNetworkOutputSchema>

export const BridgeOutputSchema = z
  .object({
    FlowOutput: z.intersection(BridgeFlowOutputSchema, z.any()).exactOptional(),
    NetworkOutput: z.intersection(BridgeNetworkOutputSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The output of the bridge.' })

export type BridgeOutput = z.infer<typeof BridgeOutputSchema>

export const ListOfBridgeOutputSchema = z.array(BridgeOutputSchema)

export type ListOfBridgeOutput = z.infer<typeof ListOfBridgeOutputSchema>

export const AddBridgeOutputsResponseSchema = z.object({
  BridgeArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    )
    .exactOptional(),
  Outputs: z
    .intersection(
      ListOfBridgeOutputSchema,
      z.any().meta({ description: 'The outputs that you added to this bridge.' }),
    )
    .exactOptional(),
})

export type AddBridgeOutputsResponse = z.infer<typeof AddBridgeOutputsResponseSchema>

export const AddBridgeNetworkOutputRequestSchema = z
  .object({
    IpAddress: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The network output IP Address.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The network output name. This name is used to reference the output and must be unique among outputs in this bridge.',
        }),
    ),
    NetworkName: z.intersection(
      StringSchema,
      z.any().meta({ description: "The network output's gateway network name." }),
    ),
    Port: z.intersection(IntegerSchema, z.any().meta({ description: 'The network output port.' })),
    Protocol: z.intersection(
      ProtocolSchema,
      z.any().meta({ description: 'The network output protocol.' }),
    ),
    Ttl: z.intersection(IntegerSchema, z.any().meta({ description: 'The network output TTL.' })),
  })
  .meta({ description: 'Add a network output to an existing bridge.' })

export type AddBridgeNetworkOutputRequest = z.infer<typeof AddBridgeNetworkOutputRequestSchema>

export const AddBridgeOutputRequestSchema = z
  .object({
    NetworkOutput: z.intersection(AddBridgeNetworkOutputRequestSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Add an output to a bridge.' })

export type AddBridgeOutputRequest = z.infer<typeof AddBridgeOutputRequestSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const VpcInterfaceAttachmentSchema = z
  .object({
    VpcInterfaceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the VPC interface to use for this resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for attaching a VPC interface to an resource.' })

export type VpcInterfaceAttachment = z.infer<typeof VpcInterfaceAttachmentSchema>

export const BridgeFlowSourceSchema = z
  .object({
    FlowArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the cloud flow used as a source of this bridge.' }),
    ),
    FlowVpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this source.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the flow source.' }),
    ),
    OutputArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the output.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.',
  })

export type BridgeFlowSource = z.infer<typeof BridgeFlowSourceSchema>

export const BridgeNetworkSourceSchema = z
  .object({
    MulticastIp: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The network source multicast IP.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the network source.' }),
    ),
    NetworkName: z.intersection(
      StringSchema,
      z.any().meta({ description: "The network source's gateway network name." }),
    ),
    Port: z.intersection(IntegerSchema, z.any().meta({ description: 'The network source port.' })),
    Protocol: z.intersection(
      ProtocolSchema,
      z.any().meta({ description: 'The network source protocol.' }),
    ),
  })
  .meta({ description: 'The source of the bridge. A network source originates at your premises.' })

export type BridgeNetworkSource = z.infer<typeof BridgeNetworkSourceSchema>

export const BridgeSourceSchema = z
  .object({
    FlowSource: z.intersection(BridgeFlowSourceSchema, z.any()).exactOptional(),
    NetworkSource: z.intersection(BridgeNetworkSourceSchema, z.any()).exactOptional(),
  })
  .meta({ description: "The bridge's source." })

export type BridgeSource = z.infer<typeof BridgeSourceSchema>

export const ListOfBridgeSourceSchema = z.array(BridgeSourceSchema)

export type ListOfBridgeSource = z.infer<typeof ListOfBridgeSourceSchema>

export const AddBridgeSourcesResponseSchema = z.object({
  BridgeArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    )
    .exactOptional(),
  Sources: z
    .intersection(
      ListOfBridgeSourceSchema,
      z.any().meta({ description: 'The sources that you added to this bridge.' }),
    )
    .exactOptional(),
})

export type AddBridgeSourcesResponse = z.infer<typeof AddBridgeSourcesResponseSchema>

export const AddBridgeFlowSourceRequestSchema = z
  .object({
    FlowArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Number (ARN) of the cloud flow to use as a source of this bridge.',
        }),
    ),
    FlowVpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this source.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the flow source. This name is used to reference the source and must be unique among sources in this bridge.',
        }),
    ),
  })
  .meta({ description: 'Add a flow source to an existing bridge.' })

export type AddBridgeFlowSourceRequest = z.infer<typeof AddBridgeFlowSourceRequestSchema>

export const AddBridgeNetworkSourceRequestSchema = z
  .object({
    MulticastIp: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The network source multicast IP.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the network source. This name is used to reference the source and must be unique among sources in this bridge.',
        }),
    ),
    NetworkName: z.intersection(
      StringSchema,
      z.any().meta({ description: "The network source's gateway network name." }),
    ),
    Port: z.intersection(IntegerSchema, z.any().meta({ description: 'The network source port.' })),
    Protocol: z.intersection(
      ProtocolSchema,
      z.any().meta({ description: 'The network source protocol.' }),
    ),
  })
  .meta({ description: 'Add a network source to an existing bridge.' })

export type AddBridgeNetworkSourceRequest = z.infer<typeof AddBridgeNetworkSourceRequestSchema>

export const AddBridgeSourceRequestSchema = z
  .object({
    FlowSource: z.intersection(AddBridgeFlowSourceRequestSchema, z.any()).exactOptional(),
    NetworkSource: z.intersection(AddBridgeNetworkSourceRequestSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'Add a source to an existing bridge.' })

export type AddBridgeSourceRequest = z.infer<typeof AddBridgeSourceRequestSchema>

export const ColorimetrySchema = z.enum([
  'BT601',
  'BT709',
  'BT2020',
  'BT2100',
  'ST2065-1',
  'ST2065-3',
  'XYZ',
])

export type Colorimetry = z.infer<typeof ColorimetrySchema>

export const RangeSchema = z.enum(['NARROW', 'FULL', 'FULLPROTECT'])

export type Range = z.infer<typeof RangeSchema>

export const ScanModeSchema = z.enum(['progressive', 'interlace', 'progressive-segmented-frame'])

export type ScanMode = z.infer<typeof ScanModeSchema>

export const TcsSchema = z.enum([
  'SDR',
  'PQ',
  'HLG',
  'LINEAR',
  'BT2100LINPQ',
  'BT2100LINHLG',
  'ST2065-1',
  'ST428-1',
  'DENSITY',
])

export type Tcs = z.infer<typeof TcsSchema>

export const FmtpSchema = z
  .object({
    ChannelOrder: z
      .intersection(StringSchema, z.any().meta({ description: 'The format of the audio channel.' }))
      .exactOptional(),
    Colorimetry: z
      .intersection(
        ColorimetrySchema,
        z.any().meta({ description: 'The format that is used for the representation of color.' }),
      )
      .exactOptional(),
    ExactFramerate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
          }),
      )
      .exactOptional(),
    Par: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The pixel aspect ratio (PAR) of the video.' }),
      )
      .exactOptional(),
    Range: z
      .intersection(RangeSchema, z.any().meta({ description: 'The encoding range of the video.' }))
      .exactOptional(),
    ScanMode: z
      .intersection(
        ScanModeSchema,
        z
          .any()
          .meta({
            description: 'The type of compression that was used to smooth the video’s appearance',
          }),
      )
      .exactOptional(),
    Tcs: z
      .intersection(
        TcsSchema,
        z
          .any()
          .meta({
            description: 'The transfer characteristic system (TCS) that is used in the video.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'FMTP' })

export type Fmtp = z.infer<typeof FmtpSchema>

export const MediaStreamAttributesSchema = z
  .object({
    Fmtp: z.intersection(
      FmtpSchema,
      z.any().meta({ description: 'A set of parameters that define the media stream.' }),
    ),
    Lang: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The audio language, in a format that is recognized by the receiver.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes that are related to the media stream.' })

export type MediaStreamAttributes = z.infer<typeof MediaStreamAttributesSchema>

export const MediaStreamTypeSchema = z.enum(['video', 'audio', 'ancillary-data'])

export type MediaStreamType = z.infer<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = z
  .object({
    Attributes: z
      .intersection(
        MediaStreamAttributesSchema,
        z.any().meta({ description: 'Attributes that are related to the media stream.' }),
      )
      .exactOptional(),
    ClockRate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The sample rate for the stream. This value is measured in Hz.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description that can help you quickly identify what your media stream is used for.',
          }),
      )
      .exactOptional(),
    Fmt: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The format type number (sometimes referred to as RTP payload type) of the media stream. MediaConnect assigns this value to the media stream. For ST 2110 JPEG XS outputs, you need to provide this value to the receiver.',
        }),
    ),
    MediaStreamId: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'A unique identifier for the media stream.' }),
    ),
    MediaStreamName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A name that helps you distinguish one media stream from another.' }),
    ),
    MediaStreamType: z.intersection(
      MediaStreamTypeSchema,
      z.any().meta({ description: 'The type of media stream.' }),
    ),
    VideoFormat: z
      .intersection(StringSchema, z.any().meta({ description: 'The resolution of the video.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A single track or stream of media that contains video, audio, or ancillary data. After you add a media stream to a flow, you can associate it with sources and outputs on that flow, as long as they use the CDI protocol or the ST 2110 JPEG XS protocol. Each source or output can consist of one or many media streams.',
  })

export type MediaStream = z.infer<typeof MediaStreamSchema>

export const ListOfMediaStreamSchema = z.array(MediaStreamSchema)

export type ListOfMediaStream = z.infer<typeof ListOfMediaStreamSchema>

export const AddFlowMediaStreamsResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that you added media streams to.' }),
    )
    .exactOptional(),
  MediaStreams: z
    .intersection(
      ListOfMediaStreamSchema,
      z.any().meta({ description: 'The media streams that you added to the flow.' }),
    )
    .exactOptional(),
})

export type AddFlowMediaStreamsResponse = z.infer<typeof AddFlowMediaStreamsResponseSchema>

export const FmtpRequestSchema = z
  .object({
    ChannelOrder: z
      .intersection(StringSchema, z.any().meta({ description: 'The format of the audio channel.' }))
      .exactOptional(),
    Colorimetry: z
      .intersection(
        ColorimetrySchema,
        z.any().meta({ description: 'The format that is used for the representation of color.' }),
      )
      .exactOptional(),
    ExactFramerate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
          }),
      )
      .exactOptional(),
    Par: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The pixel aspect ratio (PAR) of the video.' }),
      )
      .exactOptional(),
    Range: z
      .intersection(RangeSchema, z.any().meta({ description: 'The encoding range of the video.' }))
      .exactOptional(),
    ScanMode: z
      .intersection(
        ScanModeSchema,
        z
          .any()
          .meta({
            description: 'The type of compression that was used to smooth the video’s appearance.',
          }),
      )
      .exactOptional(),
    Tcs: z
      .intersection(
        TcsSchema,
        z
          .any()
          .meta({
            description: 'The transfer characteristic system (TCS) that is used in the video.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings that you want to use to define the media stream.' })

export type FmtpRequest = z.infer<typeof FmtpRequestSchema>

export const MediaStreamAttributesRequestSchema = z
  .object({
    Fmtp: z
      .intersection(
        FmtpRequestSchema,
        z
          .any()
          .meta({ description: 'The settings that you want to use to define the media stream.' }),
      )
      .exactOptional(),
    Lang: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The audio language, in a format that is recognized by the receiver.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes that are related to the media stream.' })

export type MediaStreamAttributesRequest = z.infer<typeof MediaStreamAttributesRequestSchema>

export const AddMediaStreamRequestSchema = z
  .object({
    Attributes: z
      .intersection(
        MediaStreamAttributesRequestSchema,
        z
          .any()
          .meta({ description: 'The attributes that you want to assign to the new media stream.' }),
      )
      .exactOptional(),
    ClockRate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description that can help you quickly identify what your media stream is used for.',
          }),
      )
      .exactOptional(),
    MediaStreamId: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'A unique identifier for the media stream.' }),
    ),
    MediaStreamName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A name that helps you distinguish one media stream from another.' }),
    ),
    MediaStreamType: z.intersection(
      MediaStreamTypeSchema,
      z.any().meta({ description: 'The type of media stream.' }),
    ),
    VideoFormat: z
      .intersection(StringSchema, z.any().meta({ description: 'The resolution of the video.' }))
      .exactOptional(),
  })
  .meta({ description: 'The media stream that you want to add to the flow.' })

export type AddMediaStreamRequest = z.infer<typeof AddMediaStreamRequestSchema>

export const AlgorithmSchema = z.enum(['aes128', 'aes192', 'aes256'])

export type Algorithm = z.infer<typeof AlgorithmSchema>

export const KeyTypeSchema = z.enum(['speke', 'static-key', 'srt-password'])

export type KeyType = z.infer<typeof KeyTypeSchema>

export const EncryptionSchema = z
  .object({
    Algorithm: z
      .intersection(
        AlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
          }),
      )
      .exactOptional(),
    ConstantInitializationVector: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    KeyType: z
      .intersection(
        KeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
        }),
    ),
    SecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the encryption of the flow.' })

export type Encryption = z.infer<typeof EncryptionSchema>

export const InterfaceSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the VPC interface.' }),
    ),
  })
  .meta({
    description:
      'The VPC interface that is used for the media stream associated with the source or output.',
  })

export type Interface = z.infer<typeof InterfaceSchema>

export const DestinationConfigurationSchema = z
  .object({
    DestinationIp: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The IP address where contents of the media stream will be sent.' }),
    ),
    DestinationPort: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The port to use when the content of the media stream is distributed to the output.',
        }),
    ),
    Interface: z.intersection(
      InterfaceSchema,
      z
        .any()
        .meta({
          description:
            'The VPC interface that is used for the media stream associated with the output.',
        }),
    ),
    OutboundIp: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The IP address that the receiver requires in order to establish a connection with the flow. This value is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the CDI or ST 2110 JPEG XS protocol.',
        }),
    ),
  })
  .meta({
    description: 'The transport parameters that are associated with an outbound media stream.',
  })

export type DestinationConfiguration = z.infer<typeof DestinationConfigurationSchema>

export const ListOfDestinationConfigurationSchema = z.array(DestinationConfigurationSchema)

export type ListOfDestinationConfiguration = z.infer<typeof ListOfDestinationConfigurationSchema>

export const EncodingNameSchema = z.enum(['jxsv', 'raw', 'smpte291', 'pcm'])

export type EncodingName = z.infer<typeof EncodingNameSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const EncoderProfileSchema = z.enum(['main', 'high'])

export type EncoderProfile = z.infer<typeof EncoderProfileSchema>

export const EncodingParametersSchema = z
  .object({
    CompressionFactor: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
        }),
    ),
    EncoderProfile: z.intersection(
      EncoderProfileSchema,
      z
        .any()
        .meta({
          description:
            'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol.',
        }),
    ),
  })
  .meta({
    description:
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  })

export type EncodingParameters = z.infer<typeof EncodingParametersSchema>

export const MediaStreamOutputConfigurationSchema = z
  .object({
    DestinationConfigurations: z
      .intersection(
        ListOfDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The transport parameters that are associated with each outbound media stream.',
          }),
      )
      .exactOptional(),
    EncodingName: z.intersection(
      EncodingNameSchema,
      z
        .any()
        .meta({
          description:
            'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
        }),
    ),
    EncodingParameters: z
      .intersection(EncodingParametersSchema, z.any().meta({ description: 'Encoding parameters' }))
      .exactOptional(),
    MediaStreamName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the media stream.' }),
    ),
  })
  .meta({
    description:
      'The media stream that is associated with the output, and the parameters for that association.',
  })

export type MediaStreamOutputConfiguration = z.infer<typeof MediaStreamOutputConfigurationSchema>

export const ListOfMediaStreamOutputConfigurationSchema = z.array(
  MediaStreamOutputConfigurationSchema,
)

export type ListOfMediaStreamOutputConfiguration = z.infer<
  typeof ListOfMediaStreamOutputConfigurationSchema
>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const TransportSchema = z
  .object({
    CidrAllowList: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
          }),
      )
      .exactOptional(),
    MaxLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
      )
      .exactOptional(),
    MaxSyncBuffer: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
          }),
      )
      .exactOptional(),
    MinLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
      )
      .exactOptional(),
    Protocol: z.intersection(
      ProtocolSchema,
      z.any().meta({ description: 'The protocol that is used by the source or output.' }),
    ),
    RemoteId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The remote ID for the Zixi-pull stream.' }),
      )
      .exactOptional(),
    SenderControlPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SenderIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SmoothingLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
          }),
      )
      .exactOptional(),
    SourceListenerAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Source IP or domain name for SRT-caller protocol.' }),
      )
      .exactOptional(),
    SourceListenerPort: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Source port for SRT-caller protocol.' }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Attributes related to the transport stream that are used in a source or output.',
  })

export type Transport = z.infer<typeof TransportSchema>

export const ListOfIntegerSchema = z.array(IntegerSchema)

export type ListOfInteger = z.infer<typeof ListOfIntegerSchema>

export const OutputSchema = z
  .object({
    DataTransferSubscriberFeePercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the output.' }))
      .exactOptional(),
    Destination: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The address where you want to send the output.' }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
          }),
      )
      .exactOptional(),
    EntitlementArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the entitlement on the originator''s flow. This value is relevant only on entitled flows.",
          }),
      )
      .exactOptional(),
    ListenerAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the receiver requires in order to establish a connection with the flow. For public networking, the ListenerAddress is represented by the elastic IP address of the flow. For private networking, the ListenerAddress is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the Zixi pull or SRT listener protocol.',
          }),
      )
      .exactOptional(),
    MediaLiveInputArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The input ARN of the AWS Elemental MediaLive channel. This parameter is relevant only for outputs that were added by creating a MediaLive input.',
          }),
      )
      .exactOptional(),
    MediaStreamOutputConfigurations: z
      .intersection(
        ListOfMediaStreamOutputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for each media stream that is associated with the output.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the output. This value must be unique within the current flow.',
        }),
    ),
    OutputArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the output.' }),
    ),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The port to use when content is distributed to this output.' }),
      )
      .exactOptional(),
    Transport: z
      .intersection(
        TransportSchema,
        z
          .any()
          .meta({
            description: 'Attributes related to the transport stream that are used in the output.',
          }),
      )
      .exactOptional(),
    VpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this output.',
          }),
      )
      .exactOptional(),
    BridgeArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the bridge that added this output.' }),
      )
      .exactOptional(),
    BridgePorts: z
      .intersection(
        ListOfIntegerSchema,
        z.any().meta({ description: 'The bridge output ports currently in use.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for an output.' })

export type Output = z.infer<typeof OutputSchema>

export const ListOfOutputSchema = z.array(OutputSchema)

export type ListOfOutput = z.infer<typeof ListOfOutputSchema>

export const AddFlowOutputsResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that these outputs were added to.' }),
    )
    .exactOptional(),
  Outputs: z
    .intersection(
      ListOfOutputSchema,
      z.any().meta({ description: 'The details of the newly added outputs.' }),
    )
    .exactOptional(),
})

export type AddFlowOutputsResponse = z.infer<typeof AddFlowOutputsResponseSchema>

export const InterfaceRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the VPC interface.' }),
    ),
  })
  .meta({
    description:
      'The VPC interface that you want to designate where the media stream is coming from or going to.',
  })

export type InterfaceRequest = z.infer<typeof InterfaceRequestSchema>

export const DestinationConfigurationRequestSchema = z
  .object({
    DestinationIp: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The IP address where you want MediaConnect to send contents of the media stream.',
        }),
    ),
    DestinationPort: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The port that you want MediaConnect to use when it distributes the media stream to the output.',
        }),
    ),
    Interface: z.intersection(
      InterfaceRequestSchema,
      z
        .any()
        .meta({
          description:
            'The VPC interface that you want to use for the media stream associated with the output.',
        }),
    ),
  })
  .meta({
    description:
      'The transport parameters that you want to associate with an outbound media stream.',
  })

export type DestinationConfigurationRequest = z.infer<typeof DestinationConfigurationRequestSchema>

export const ListOfDestinationConfigurationRequestSchema = z.array(
  DestinationConfigurationRequestSchema,
)

export type ListOfDestinationConfigurationRequest = z.infer<
  typeof ListOfDestinationConfigurationRequestSchema
>

export const EncodingParametersRequestSchema = z
  .object({
    CompressionFactor: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
        }),
    ),
    EncoderProfile: z.intersection(
      EncoderProfileSchema,
      z
        .any()
        .meta({
          description:
            'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, if at least one source on the flow uses the CDI protocol.',
        }),
    ),
  })
  .meta({
    description:
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
  })

export type EncodingParametersRequest = z.infer<typeof EncodingParametersRequestSchema>

export const MediaStreamOutputConfigurationRequestSchema = z
  .object({
    DestinationConfigurations: z
      .intersection(
        ListOfDestinationConfigurationRequestSchema,
        z
          .any()
          .meta({
            description:
              'The transport parameters that you want to associate with the media stream.',
          }),
      )
      .exactOptional(),
    EncodingName: z.intersection(
      EncodingNameSchema,
      z
        .any()
        .meta({
          description:
            'The format that will be used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
        }),
    ),
    EncodingParameters: z
      .intersection(
        EncodingParametersRequestSchema,
        z
          .any()
          .meta({
            description:
              'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
          }),
      )
      .exactOptional(),
    MediaStreamName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The name of the media stream that is associated with the output.' }),
    ),
  })
  .meta({
    description:
      'The media stream that you want to associate with the output, and the parameters for that association.',
  })

export type MediaStreamOutputConfigurationRequest = z.infer<
  typeof MediaStreamOutputConfigurationRequestSchema
>

export const ListOfMediaStreamOutputConfigurationRequestSchema = z.array(
  MediaStreamOutputConfigurationRequestSchema,
)

export type ListOfMediaStreamOutputConfigurationRequest = z.infer<
  typeof ListOfMediaStreamOutputConfigurationRequestSchema
>

export const AddOutputRequestSchema = z
  .object({
    CidrAllowList: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address from which video will be sent to output destinations.',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
          }),
      )
      .exactOptional(),
    MaxLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
      )
      .exactOptional(),
    MediaStreamOutputConfigurations: z
      .intersection(
        ListOfMediaStreamOutputConfigurationRequestSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that are associated with the output, and the parameters for those associations.',
          }),
      )
      .exactOptional(),
    MinLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the output. This value must be unique within the current flow.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The port to use when content is distributed to this output.' }),
      )
      .exactOptional(),
    Protocol: z.intersection(
      ProtocolSchema,
      z.any().meta({ description: 'The protocol to use for the output.' }),
    ),
    RemoteId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The remote ID for the Zixi-pull output stream.' }),
      )
      .exactOptional(),
    SenderControlPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SmoothingLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
          }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
      )
      .exactOptional(),
    VpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output that you want to add to this flow.' })

export type AddOutputRequest = z.infer<typeof AddOutputRequestSchema>

export const AddFlowOutputs420ExceptionSchema = z.any()

export type AddFlowOutputs420Exception = z.infer<typeof AddFlowOutputs420ExceptionSchema>

export const InputConfigurationSchema = z
  .object({
    InputIp: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The IP address that the flow listens on for incoming content for a media stream.',
        }),
    ),
    InputPort: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The port that the flow listens on for an incoming media stream.' }),
    ),
    Interface: z.intersection(
      InterfaceSchema,
      z.any().meta({ description: 'The VPC interface where the media stream comes in from.' }),
    ),
  })
  .meta({
    description: 'The transport parameters that are associated with an incoming media stream.',
  })

export type InputConfiguration = z.infer<typeof InputConfigurationSchema>

export const ListOfInputConfigurationSchema = z.array(InputConfigurationSchema)

export type ListOfInputConfiguration = z.infer<typeof ListOfInputConfigurationSchema>

export const MediaStreamSourceConfigurationSchema = z
  .object({
    EncodingName: z.intersection(
      EncodingNameSchema,
      z
        .any()
        .meta({
          description:
            'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
        }),
    ),
    InputConfigurations: z
      .intersection(
        ListOfInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The transport parameters that are associated with an incoming media stream.',
          }),
      )
      .exactOptional(),
    MediaStreamName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the media stream.' }),
    ),
  })
  .meta({
    description:
      'The media stream that is associated with the source, and the parameters for that association.',
  })

export type MediaStreamSourceConfiguration = z.infer<typeof MediaStreamSourceConfigurationSchema>

export const ListOfMediaStreamSourceConfigurationSchema = z.array(
  MediaStreamSourceConfigurationSchema,
)

export type ListOfMediaStreamSourceConfiguration = z.infer<
  typeof ListOfMediaStreamSourceConfigurationSchema
>

export const GatewayBridgeSourceSchema = z
  .object({
    BridgeArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the bridge feeding this flow.' }),
    ),
    VpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this bridge source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The source configuration for cloud flows receiving a stream from a bridge.',
  })

export type GatewayBridgeSource = z.infer<typeof GatewayBridgeSourceSchema>

export const SourceSchema = z
  .object({
    DataTransferSubscriberFeePercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
          }),
      )
      .exactOptional(),
    Decryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption that is used on the content ingested from this source.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
          }),
      )
      .exactOptional(),
    EntitlementArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the entitlement that allows you to subscribe to content that comes from another AWS account. The entitlement is set by the content originator and the ARN is generated as part of the originator's flow.",
          }),
      )
      .exactOptional(),
    IngestIp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address that the flow will be listening on for incoming content.',
          }),
      )
      .exactOptional(),
    IngestPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The port that the flow will be listening on for incoming content.',
          }),
      )
      .exactOptional(),
    MediaStreamSourceConfigurations: z
      .intersection(
        ListOfMediaStreamSourceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that are associated with the source, and the parameters for those associations.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the source.' })),
    SenderControlPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SenderIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the source.' }),
    ),
    Transport: z
      .intersection(
        TransportSchema,
        z
          .any()
          .meta({
            description: 'Attributes related to the transport stream that are used in the source.',
          }),
      )
      .exactOptional(),
    VpcInterfaceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the VPC interface that is used for this source.' }),
      )
      .exactOptional(),
    WhitelistCidr: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
      )
      .exactOptional(),
    GatewayBridgeSource: z
      .intersection(
        GatewayBridgeSourceSchema,
        z
          .any()
          .meta({
            description:
              'The source configuration for cloud flows receiving a stream from a bridge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for the source of the flow.' })

export type Source = z.infer<typeof SourceSchema>

export const ListOfSourceSchema = z.array(SourceSchema)

export type ListOfSource = z.infer<typeof ListOfSourceSchema>

export const AddFlowSourcesResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that these sources were added to.' }),
    )
    .exactOptional(),
  Sources: z
    .intersection(
      ListOfSourceSchema,
      z.any().meta({ description: 'The details of the newly added sources.' }),
    )
    .exactOptional(),
})

export type AddFlowSourcesResponse = z.infer<typeof AddFlowSourcesResponseSchema>

export const InputConfigurationRequestSchema = z
  .object({
    InputPort: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The port that you want the flow to listen on for an incoming media stream.',
        }),
    ),
    Interface: z.intersection(
      InterfaceRequestSchema,
      z
        .any()
        .meta({
          description: 'The VPC interface that you want to use for the incoming media stream.',
        }),
    ),
  })
  .meta({
    description:
      'The transport parameters that you want to associate with an incoming media stream.',
  })

export type InputConfigurationRequest = z.infer<typeof InputConfigurationRequestSchema>

export const ListOfInputConfigurationRequestSchema = z.array(InputConfigurationRequestSchema)

export type ListOfInputConfigurationRequest = z.infer<typeof ListOfInputConfigurationRequestSchema>

export const MediaStreamSourceConfigurationRequestSchema = z
  .object({
    EncodingName: z.intersection(
      EncodingNameSchema,
      z
        .any()
        .meta({
          description:
            'The format you want to use to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
        }),
    ),
    InputConfigurations: z
      .intersection(
        ListOfInputConfigurationRequestSchema,
        z
          .any()
          .meta({
            description:
              'The transport parameters that you want to associate with the media stream.',
          }),
      )
      .exactOptional(),
    MediaStreamName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the media stream.' }),
    ),
  })
  .meta({
    description: 'The definition of a media stream that you want to associate with the source.',
  })

export type MediaStreamSourceConfigurationRequest = z.infer<
  typeof MediaStreamSourceConfigurationRequestSchema
>

export const ListOfMediaStreamSourceConfigurationRequestSchema = z.array(
  MediaStreamSourceConfigurationRequestSchema,
)

export type ListOfMediaStreamSourceConfigurationRequest = z.infer<
  typeof ListOfMediaStreamSourceConfigurationRequestSchema
>

export const SetGatewayBridgeSourceRequestSchema = z
  .object({
    BridgeArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the bridge feeding this flow.' }),
    ),
    VpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this bridge source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The source configuration for cloud flows receiving a stream from a bridge.',
  })

export type SetGatewayBridgeSourceRequest = z.infer<typeof SetGatewayBridgeSourceRequestSchema>

export const SetSourceRequestSchema = z
  .object({
    Decryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
          }),
      )
      .exactOptional(),
    EntitlementArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
          }),
      )
      .exactOptional(),
    IngestPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The port that the flow will be listening on for incoming content.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
          }),
      )
      .exactOptional(),
    MaxLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
      )
      .exactOptional(),
    MaxSyncBuffer: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
          }),
      )
      .exactOptional(),
    MediaStreamSourceConfigurations: z
      .intersection(
        ListOfMediaStreamSourceConfigurationRequestSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that are associated with the source, and the parameters for those associations.',
          }),
      )
      .exactOptional(),
    MinLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the source.' }))
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolSchema,
        z.any().meta({ description: 'The protocol that is used by the source.' }),
      )
      .exactOptional(),
    SenderControlPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SenderIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SourceListenerAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Source IP or domain name for SRT-caller protocol.' }),
      )
      .exactOptional(),
    SourceListenerPort: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Source port for SRT-caller protocol.' }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
      )
      .exactOptional(),
    VpcInterfaceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the VPC interface to use for this source.' }),
      )
      .exactOptional(),
    WhitelistCidr: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
      )
      .exactOptional(),
    GatewayBridgeSource: z
      .intersection(
        SetGatewayBridgeSourceRequestSchema,
        z
          .any()
          .meta({
            description:
              'The source configuration for cloud flows receiving a stream from a bridge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for the source of the flow.' })

export type SetSourceRequest = z.infer<typeof SetSourceRequestSchema>

export const NetworkInterfaceTypeSchema = z.enum(['ena', 'efa'])

export type NetworkInterfaceType = z.infer<typeof NetworkInterfaceTypeSchema>

export const VpcInterfaceSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Immutable and has to be a unique against other VpcInterfaces in this Flow.',
        }),
    ),
    NetworkInterfaceIds: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "IDs of the network interfaces created in customer's account by MediaConnect.",
        }),
    ),
    NetworkInterfaceType: z.intersection(
      NetworkInterfaceTypeSchema,
      z.any().meta({ description: 'The type of network interface.' }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "Role Arn MediaConnect can assumes to create ENIs in customer's account",
        }),
    ),
    SecurityGroupIds: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'Security Group IDs to be used on ENI.' }),
    ),
    SubnetId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Subnet must be in the AZ of the Flow' }),
    ),
  })
  .meta({ description: 'The settings for a VPC Source.' })

export type VpcInterface = z.infer<typeof VpcInterfaceSchema>

export const ListOfVpcInterfaceSchema = z.array(VpcInterfaceSchema)

export type ListOfVpcInterface = z.infer<typeof ListOfVpcInterfaceSchema>

export const AddFlowVpcInterfacesResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that these VPC interfaces were added to.' }),
    )
    .exactOptional(),
  VpcInterfaces: z
    .intersection(
      ListOfVpcInterfaceSchema,
      z.any().meta({ description: 'The details of the newly added VPC interfaces.' }),
    )
    .exactOptional(),
})

export type AddFlowVpcInterfacesResponse = z.infer<typeof AddFlowVpcInterfacesResponseSchema>

export const VpcInterfaceRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the VPC Interface. This value must be unique within the current flow.',
        }),
    ),
    NetworkInterfaceType: z
      .intersection(
        NetworkInterfaceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of network interface. If this value is not included in the request, MediaConnect uses ENA as the networkInterfaceType.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "Role Arn MediaConnect can assumes to create ENIs in customer's account",
        }),
    ),
    SecurityGroupIds: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'Security Group IDs to be used on ENI.' }),
    ),
    SubnetId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Subnet must be in the AZ of the Flow' }),
    ),
  })
  .meta({ description: 'Desired VPC Interface for a Flow' })

export type VpcInterfaceRequest = z.infer<typeof VpcInterfaceRequestSchema>

export const MessageDetailSchema = z.object({
  Code: z.intersection(StringSchema, z.any().meta({ description: 'The error code.' })),
  Message: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The specific error message that MediaConnect returns to help you understand the reason that the request did not succeed.',
      }),
  ),
  ResourceName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the resource.' }))
    .exactOptional(),
})

export type MessageDetail = z.infer<typeof MessageDetailSchema>

export const ListOfMessageDetailSchema = z.array(MessageDetailSchema)

export type ListOfMessageDetail = z.infer<typeof ListOfMessageDetailSchema>

export const BridgeStateSchema = z.enum([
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
])

export type BridgeState = z.infer<typeof BridgeStateSchema>

export const EgressGatewayBridgeSchema = z.object({
  InstanceId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the instance running this bridge.' }),
    )
    .exactOptional(),
  MaxBitrate: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The maximum expected bitrate (in bps) of the egress bridge.' }),
  ),
})

export type EgressGatewayBridge = z.infer<typeof EgressGatewayBridgeSchema>

export const IngressGatewayBridgeSchema = z.object({
  InstanceId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the instance running this bridge.' }),
    )
    .exactOptional(),
  MaxBitrate: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The maximum expected bitrate (in bps) of the ingress bridge.' }),
  ),
  MaxOutputs: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The maximum number of outputs on the ingress bridge.' }),
  ),
})

export type IngressGatewayBridge = z.infer<typeof IngressGatewayBridgeSchema>

export const FailoverModeSchema = z.enum(['MERGE', 'FAILOVER'])

export type FailoverMode = z.infer<typeof FailoverModeSchema>

export const SourcePrioritySchema = z
  .object({
    PrimarySource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the source you choose as the primary source for this flow.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
  })

export type SourcePriority = z.infer<typeof SourcePrioritySchema>

export const StateSchema = z.enum(['ENABLED', 'DISABLED'])

export type State = z.infer<typeof StateSchema>

export const FailoverConfigSchema = z
  .object({
    FailoverMode: z
      .intersection(
        FailoverModeSchema,
        z
          .any()
          .meta({
            description:
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
          }),
      )
      .exactOptional(),
    RecoveryWindow: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Search window time to look for dash-7 packets' }),
      )
      .exactOptional(),
    SourcePriority: z
      .intersection(
        SourcePrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
          }),
      )
      .exactOptional(),
    State: z.intersection(StateSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The settings for source failover.' })

export type FailoverConfig = z.infer<typeof FailoverConfigSchema>

export const BridgeSchema = z
  .object({
    BridgeArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    ),
    BridgeMessages: z.intersection(ListOfMessageDetailSchema, z.any()).exactOptional(),
    BridgeState: z.intersection(BridgeStateSchema, z.any()),
    EgressGatewayBridge: z.intersection(EgressGatewayBridgeSchema, z.any()).exactOptional(),
    IngressGatewayBridge: z.intersection(IngressGatewayBridgeSchema, z.any()).exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the bridge.' })),
    Outputs: z
      .intersection(
        ListOfBridgeOutputSchema,
        z.any().meta({ description: 'The outputs on this bridge.' }),
      )
      .exactOptional(),
    PlacementArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The placement Amazon Resource Number (ARN) of the bridge.' }),
    ),
    SourceFailoverConfig: z.intersection(FailoverConfigSchema, z.any()).exactOptional(),
    Sources: z
      .intersection(
        ListOfBridgeSourceSchema,
        z.any().meta({ description: 'The sources on this bridge.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A Bridge is the connection between your datacenter's Instances and the AWS cloud. A bridge can be used to send video from the AWS cloud to your datacenter or from your datacenter to the AWS cloud.",
  })

export type Bridge = z.infer<typeof BridgeSchema>

export const CreateBridgeResponseSchema = z.object({
  Bridge: z.intersection(BridgeSchema, z.any()).exactOptional(),
})

export type CreateBridgeResponse = z.infer<typeof CreateBridgeResponseSchema>

export const CreateBridge420ExceptionSchema = z.any()

export type CreateBridge420Exception = z.infer<typeof CreateBridge420ExceptionSchema>

export const EntitlementStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type EntitlementStatus = z.infer<typeof EntitlementStatusSchema>

export const EntitlementSchema = z
  .object({
    DataTransferSubscriberFeePercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the entitlement.' }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption that will be used on the output that is associated with this entitlement.',
          }),
      )
      .exactOptional(),
    EntitlementArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the entitlement.' }),
    ),
    EntitlementStatus: z
      .intersection(
        EntitlementStatusSchema,
        z.any().meta({ description: 'An indication of whether the entitlement is enabled.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the entitlement.' }),
    ),
    Subscribers: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
        }),
    ),
  })
  .meta({ description: 'The settings for a flow entitlement.' })

export type Entitlement = z.infer<typeof EntitlementSchema>

export const ListOfEntitlementSchema = z.array(EntitlementSchema)

export type ListOfEntitlement = z.infer<typeof ListOfEntitlementSchema>

export const StatusSchema = z.enum([
  'STANDBY',
  'ACTIVE',
  'UPDATING',
  'DELETING',
  'STARTING',
  'STOPPING',
  'ERROR',
])

export type Status = z.infer<typeof StatusSchema>

export const MaintenanceDaySchema = z.enum([
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
])

export type MaintenanceDay = z.infer<typeof MaintenanceDaySchema>

export const MaintenanceSchema = z
  .object({
    MaintenanceDay: z
      .intersection(
        MaintenanceDaySchema,
        z
          .any()
          .meta({
            description:
              'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
          }),
      )
      .exactOptional(),
    MaintenanceDeadline: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Maintenance has to be performed before this deadline in ISO UTC format. Example: 2021-01-30T08:30:00Z.',
          }),
      )
      .exactOptional(),
    MaintenanceScheduledDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
          }),
      )
      .exactOptional(),
    MaintenanceStartHour: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The maintenance setting of a flow' })

export type Maintenance = z.infer<typeof MaintenanceSchema>

export const FlowSchema = z
  .object({
    AvailabilityZone: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS.',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the flow. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
          }),
      )
      .exactOptional(),
    EgressIp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address from which video will be sent to output destinations.',
          }),
      )
      .exactOptional(),
    Entitlements: z.intersection(
      ListOfEntitlementSchema,
      z.any().meta({ description: 'The entitlements in this flow.' }),
    ),
    FlowArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
    ),
    MediaStreams: z
      .intersection(
        ListOfMediaStreamSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that are associated with the flow. After you associate a media stream with a source, you can also associate it with outputs on the flow.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the flow.' })),
    Outputs: z.intersection(
      ListOfOutputSchema,
      z.any().meta({ description: 'The outputs in this flow.' }),
    ),
    Source: z.intersection(SourceSchema, z.any()),
    SourceFailoverConfig: z.intersection(FailoverConfigSchema, z.any()).exactOptional(),
    Sources: z.intersection(ListOfSourceSchema, z.any()).exactOptional(),
    Status: z.intersection(
      StatusSchema,
      z.any().meta({ description: 'The current status of the flow.' }),
    ),
    VpcInterfaces: z
      .intersection(
        ListOfVpcInterfaceSchema,
        z.any().meta({ description: 'The VPC Interfaces for this flow.' }),
      )
      .exactOptional(),
    Maintenance: z.intersection(MaintenanceSchema, z.any()).exactOptional(),
  })
  .meta({
    description: 'The settings for a flow, including its source, outputs, and entitlements.',
  })

export type Flow = z.infer<typeof FlowSchema>

export const CreateFlowResponseSchema = z.object({
  Flow: z.intersection(FlowSchema, z.any()).exactOptional(),
})

export type CreateFlowResponse = z.infer<typeof CreateFlowResponseSchema>

export const GrantEntitlementRequestSchema = z
  .object({
    DataTransferSubscriberFeePercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption that will be used on the output that is associated with this entitlement. Allowable encryption types: static-key, speke.',
          }),
      )
      .exactOptional(),
    EntitlementStatus: z
      .intersection(
        EntitlementStatusSchema,
        z
          .any()
          .meta({
            description:
              'An indication of whether the new entitlement should be enabled or disabled as soon as it is created. If you don’t specify the entitlementStatus field in your request, MediaConnect sets it to ENABLED.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the entitlement. This value must be unique within the current flow.',
          }),
      )
      .exactOptional(),
    Subscribers: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flows using your content as the source.',
        }),
    ),
  })
  .meta({ description: 'The entitlements that you want to grant on a flow.' })

export type GrantEntitlementRequest = z.infer<typeof GrantEntitlementRequestSchema>

export const CreateFlow420ExceptionSchema = z.any()

export type CreateFlow420Exception = z.infer<typeof CreateFlow420ExceptionSchema>

export const GatewayStateSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'ERROR',
  'DELETING',
  'DELETED',
])

export type GatewayState = z.infer<typeof GatewayStateSchema>

export const GatewayNetworkSchema = z
  .object({
    CidrBlock: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique IP address range to use for this network. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the network. This name is used to reference the network and must be unique among networks in this gateway.',
        }),
    ),
  })
  .meta({ description: 'The network settings for a gateway.' })

export type GatewayNetwork = z.infer<typeof GatewayNetworkSchema>

export const ListOfGatewayNetworkSchema = z.array(GatewayNetworkSchema)

export type ListOfGatewayNetwork = z.infer<typeof ListOfGatewayNetworkSchema>

export const GatewaySchema = z
  .object({
    EgressCidrBlocks: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The range of IP addresses that contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
    ),
    GatewayArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ),
    GatewayMessages: z.intersection(ListOfMessageDetailSchema, z.any()).exactOptional(),
    GatewayState: z
      .intersection(
        GatewayStateSchema,
        z.any().meta({ description: 'The current status of the gateway.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the gateway. This name can not be modified after the gateway is created.',
        }),
    ),
    Networks: z.intersection(
      ListOfGatewayNetworkSchema,
      z.any().meta({ description: 'The list of networks in the gateway.' }),
    ),
  })
  .meta({ description: 'The settings for a gateway, including its networks.' })

export type Gateway = z.infer<typeof GatewaySchema>

export const CreateGatewayResponseSchema = z.object({
  Gateway: z.intersection(GatewaySchema, z.any()).exactOptional(),
})

export type CreateGatewayResponse = z.infer<typeof CreateGatewayResponseSchema>

export const CreateGateway420ExceptionSchema = z.any()

export type CreateGateway420Exception = z.infer<typeof CreateGateway420ExceptionSchema>

export const DeleteBridgeResponseSchema = z.object({
  BridgeArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the deleted bridge.' }),
    )
    .exactOptional(),
})

export type DeleteBridgeResponse = z.infer<typeof DeleteBridgeResponseSchema>

export const DeleteFlowResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that was deleted.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The status of the flow when the DeleteFlow process begins.' }),
    )
    .exactOptional(),
})

export type DeleteFlowResponse = z.infer<typeof DeleteFlowResponseSchema>

export const DeleteGatewayResponseSchema = z.object({
  GatewayArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the gateway that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteGatewayResponse = z.infer<typeof DeleteGatewayResponseSchema>

export const InstanceStateSchema = z.enum([
  'REGISTERING',
  'ACTIVE',
  'DEREGISTERING',
  'DEREGISTERED',
  'REGISTRATION_ERROR',
  'DEREGISTRATION_ERROR',
])

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const DeregisterGatewayInstanceResponseSchema = z.object({
  GatewayInstanceArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    )
    .exactOptional(),
  InstanceState: z
    .intersection(InstanceStateSchema, z.any().meta({ description: 'The status of the instance.' }))
    .exactOptional(),
})

export type DeregisterGatewayInstanceResponse = z.infer<
  typeof DeregisterGatewayInstanceResponseSchema
>

export const DescribeBridgeResponseSchema = z.object({
  Bridge: z.intersection(BridgeSchema, z.any()).exactOptional(),
})

export type DescribeBridgeResponse = z.infer<typeof DescribeBridgeResponseSchema>

export const MessagesSchema = z
  .object({
    Errors: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of errors that might have been generated from processes on this flow.',
        }),
    ),
  })
  .meta({ description: 'Messages that provide the state of the flow.' })

export type Messages = z.infer<typeof MessagesSchema>

export const DescribeFlowResponseSchema = z.object({
  Flow: z.intersection(FlowSchema, z.any()).exactOptional(),
  Messages: z.intersection(MessagesSchema, z.any()).exactOptional(),
})

export type DescribeFlowResponse = z.infer<typeof DescribeFlowResponseSchema>

export const DescribeGatewayResponseSchema = z.object({
  Gateway: z.intersection(GatewaySchema, z.any()).exactOptional(),
})

export type DescribeGatewayResponse = z.infer<typeof DescribeGatewayResponseSchema>

export const BridgePlacementSchema = z.enum(['AVAILABLE', 'LOCKED'])

export type BridgePlacement = z.infer<typeof BridgePlacementSchema>

export const ConnectionStatusSchema = z.enum(['CONNECTED', 'DISCONNECTED'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const GatewayInstanceSchema = z
  .object({
    BridgePlacement: z.intersection(
      BridgePlacementSchema,
      z
        .any()
        .meta({
          description:
            'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
        }),
    ),
    ConnectionStatus: z.intersection(
      ConnectionStatusSchema,
      z.any().meta({ description: 'The connection state of the instance.' }),
    ),
    GatewayArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    ),
    GatewayInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ),
    InstanceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The managed instance ID generated by the SSM install. This will begin with "mi-".',
        }),
    ),
    InstanceMessages: z.intersection(ListOfMessageDetailSchema, z.any()).exactOptional(),
    InstanceState: z.intersection(
      InstanceStateSchema,
      z.any().meta({ description: 'The status of the instance.' }),
    ),
    RunningBridgeCount: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The running bridge count.' }),
    ),
  })
  .meta({ description: 'The settings for an instance in a gateway.' })

export type GatewayInstance = z.infer<typeof GatewayInstanceSchema>

export const DescribeGatewayInstanceResponseSchema = z.object({
  GatewayInstance: z.intersection(GatewayInstanceSchema, z.any()).exactOptional(),
})

export type DescribeGatewayInstanceResponse = z.infer<typeof DescribeGatewayInstanceResponseSchema>

export const DurationUnitsSchema = z.literal('MONTHS')

export type DurationUnits = z.infer<typeof DurationUnitsSchema>

export const PriceUnitsSchema = z.literal('HOURLY')

export type PriceUnits = z.infer<typeof PriceUnitsSchema>

export const ResourceTypeSchema = z.literal('Mbps_Outbound_Bandwidth')

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceSpecificationSchema = z
  .object({
    ReservedBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The amount of outbound bandwidth that is discounted in the offering.',
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of resource and the unit that is being billed for.' }),
    ),
  })
  .meta({ description: 'A definition of what is being billed for, including the type and amount.' })

export type ResourceSpecification = z.infer<typeof ResourceSpecificationSchema>

export const OfferingSchema = z
  .object({
    CurrencyCode: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of currency that is used for billing. The currencyCode used for all reservations is US dollars.',
        }),
    ),
    Duration: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The length of time that your reservation would be active.' }),
    ),
    DurationUnits: z.intersection(
      DurationUnitsSchema,
      z.any().meta({ description: 'The unit of measurement for the duration of the offering.' }),
    ),
    OfferingArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
        }),
    ),
    OfferingDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the offering.' }),
    ),
    PricePerUnit: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The cost of a single unit. This value, in combination with priceUnits, makes up the rate.',
        }),
    ),
    PriceUnits: z.intersection(
      PriceUnitsSchema,
      z
        .any()
        .meta({
          description:
            'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate.',
        }),
    ),
    ResourceSpecification: z.intersection(
      ResourceSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering.',
        }),
    ),
  })
  .meta({
    description:
      'A savings plan that reserves a certain amount of outbound bandwidth usage at a discounted rate each month over a period of time.',
  })

export type Offering = z.infer<typeof OfferingSchema>

export const DescribeOfferingResponseSchema = z.object({
  Offering: z.intersection(OfferingSchema, z.any()).exactOptional(),
})

export type DescribeOfferingResponse = z.infer<typeof DescribeOfferingResponseSchema>

export const ReservationStateSchema = z.enum(['ACTIVE', 'EXPIRED', 'PROCESSING', 'CANCELED'])

export type ReservationState = z.infer<typeof ReservationStateSchema>

export const ReservationSchema = z
  .object({
    CurrencyCode: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of currency that is used for billing. The currencyCode used for your reservation is US dollars.',
        }),
    ),
    Duration: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The length of time that this reservation is active. MediaConnect defines this value in the offering.',
        }),
    ),
    DurationUnits: z.intersection(
      DurationUnitsSchema,
      z
        .any()
        .meta({
          description:
            'The unit of measurement for the duration of the reservation. MediaConnect defines this value in the offering.',
        }),
    ),
    End: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The day and time that this reservation expires. This value is calculated based on the start date and time that you set and the offering's duration.",
        }),
    ),
    OfferingArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
        }),
    ),
    OfferingDescription: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A description of the offering. MediaConnect defines this value in the offering.',
        }),
    ),
    PricePerUnit: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The cost of a single unit. This value, in combination with priceUnits, makes up the rate. MediaConnect defines this value in the offering.',
        }),
    ),
    PriceUnits: z.intersection(
      PriceUnitsSchema,
      z
        .any()
        .meta({
          description:
            'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate. MediaConnect defines this value in the offering.',
        }),
    ),
    ReservationArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that MediaConnect assigns to the reservation when you purchase an offering.',
        }),
    ),
    ReservationName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name that you assigned to the reservation when you purchased the offering.',
        }),
    ),
    ReservationState: z.intersection(
      ReservationStateSchema,
      z.any().meta({ description: 'The status of your reservation.' }),
    ),
    ResourceSpecification: z.intersection(
      ResourceSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering. MediaConnect defines the values that make up the resourceSpecification in the offering.',
        }),
    ),
    Start: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The day and time that the reservation becomes active. You set this value when you purchase the offering.',
        }),
    ),
  })
  .meta({
    description:
      'A pricing agreement for a discounted rate for a specific outbound bandwidth that your MediaConnect account will use each month over a specific time period. The discounted rate in the reservation applies to outbound bandwidth for all flows from your account until your account reaches the amount of bandwidth in your reservation. If you use more outbound bandwidth than the agreed upon amount in a single month, the overage is charged at the on-demand rate.',
  })

export type Reservation = z.infer<typeof ReservationSchema>

export const DescribeReservationResponseSchema = z.object({
  Reservation: z.intersection(ReservationSchema, z.any()).exactOptional(),
})

export type DescribeReservationResponse = z.infer<typeof DescribeReservationResponseSchema>

export const GrantFlowEntitlementsResponseSchema = z.object({
  Entitlements: z
    .intersection(
      ListOfEntitlementSchema,
      z.any().meta({ description: 'The entitlements that were just granted.' }),
    )
    .exactOptional(),
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that these entitlements were granted to.' }),
    )
    .exactOptional(),
})

export type GrantFlowEntitlementsResponse = z.infer<typeof GrantFlowEntitlementsResponseSchema>

export const GrantFlowEntitlements420ExceptionSchema = z.any()

export type GrantFlowEntitlements420Exception = z.infer<
  typeof GrantFlowEntitlements420ExceptionSchema
>

export const ListedBridgeSchema = z
  .object({
    BridgeArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the bridge.' }),
    ),
    BridgeState: z.intersection(BridgeStateSchema, z.any()),
    BridgeType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The type of the bridge.' }),
    ),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the bridge.' })),
    PlacementArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the gateway associated with the bridge.' }),
    ),
  })
  .meta({ description: 'Displays details of the selected bridge.' })

export type ListedBridge = z.infer<typeof ListedBridgeSchema>

export const ListOfListedBridgeSchema = z.array(ListedBridgeSchema)

export type ListOfListedBridge = z.infer<typeof ListOfListedBridgeSchema>

export const ListBridgesResponseSchema = z.object({
  Bridges: z
    .intersection(
      ListOfListedBridgeSchema,
      z.any().meta({ description: 'A list of bridge summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListBridges request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListBridges request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
})

export type ListBridgesResponse = z.infer<typeof ListBridgesResponseSchema>

export const ListedEntitlementSchema = z
  .object({
    DataTransferSubscriberFeePercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
          }),
      )
      .exactOptional(),
    EntitlementArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the entitlement.' }),
    ),
    EntitlementName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the entitlement.' }),
    ),
  })
  .meta({ description: 'An entitlement that has been granted to you from other AWS accounts.' })

export type ListedEntitlement = z.infer<typeof ListedEntitlementSchema>

export const ListOfListedEntitlementSchema = z.array(ListedEntitlementSchema)

export type ListOfListedEntitlement = z.infer<typeof ListOfListedEntitlementSchema>

export const ListEntitlementsResponseSchema = z.object({
  Entitlements: z
    .intersection(
      ListOfListedEntitlementSchema,
      z
        .any()
        .meta({
          description:
            'A list of entitlements that have been granted to you from other AWS accounts.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListEntitlements request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListEntitlements request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
})

export type ListEntitlementsResponse = z.infer<typeof ListEntitlementsResponseSchema>

export const SourceTypeSchema = z.enum(['OWNED', 'ENTITLED'])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const ListedFlowSchema = z
  .object({
    AvailabilityZone: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Availability Zone that the flow was created in.' }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the flow.' }),
    ),
    FlowArn: z.intersection(StringSchema, z.any().meta({ description: 'The ARN of the flow.' })),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the flow.' })),
    SourceType: z.intersection(
      SourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of source. This value is either owned (originated somewhere other than an AWS Elemental MediaConnect flow owned by another AWS account) or entitled (originated at an AWS Elemental MediaConnect flow owned by another AWS account).',
        }),
    ),
    Status: z.intersection(
      StatusSchema,
      z.any().meta({ description: 'The current status of the flow.' }),
    ),
    Maintenance: z.intersection(MaintenanceSchema, z.any()).exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of a flow, including its ARN, Availability Zone, and source type.',
  })

export type ListedFlow = z.infer<typeof ListedFlowSchema>

export const ListOfListedFlowSchema = z.array(ListedFlowSchema)

export type ListOfListedFlow = z.infer<typeof ListOfListedFlowSchema>

export const ListFlowsResponseSchema = z.object({
  Flows: z
    .intersection(
      ListOfListedFlowSchema,
      z.any().meta({ description: 'A list of flow summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListFlows request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
})

export type ListFlowsResponse = z.infer<typeof ListFlowsResponseSchema>

export const ListedGatewayInstanceSchema = z
  .object({
    GatewayArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ),
    GatewayInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    ),
    InstanceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The managed instance ID generated by the SSM install. This will begin with "mi-".',
        }),
    ),
    InstanceState: z
      .intersection(
        InstanceStateSchema,
        z.any().meta({ description: 'The status of the instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of an instance.' })

export type ListedGatewayInstance = z.infer<typeof ListedGatewayInstanceSchema>

export const ListOfListedGatewayInstanceSchema = z.array(ListedGatewayInstanceSchema)

export type ListOfListedGatewayInstance = z.infer<typeof ListOfListedGatewayInstanceSchema>

export const ListGatewayInstancesResponseSchema = z.object({
  Instances: z
    .intersection(
      ListOfListedGatewayInstanceSchema,
      z.any().meta({ description: 'A list of instance summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListInstances request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListInstances request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
})

export type ListGatewayInstancesResponse = z.infer<typeof ListGatewayInstancesResponseSchema>

export const ListedGatewaySchema = z
  .object({
    GatewayArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the gateway.' }),
    ),
    GatewayState: z.intersection(GatewayStateSchema, z.any()),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the gateway.' })),
  })
  .meta({ description: 'Provides a summary of a gateway, including its name, ARN, and status.' })

export type ListedGateway = z.infer<typeof ListedGatewaySchema>

export const ListOfListedGatewaySchema = z.array(ListedGatewaySchema)

export type ListOfListedGateway = z.infer<typeof ListOfListedGatewaySchema>

export const ListGatewaysResponseSchema = z.object({
  Gateways: z
    .intersection(
      ListOfListedGatewaySchema,
      z.any().meta({ description: 'A list of gateway summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListGateways request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListGateways request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
})

export type ListGatewaysResponse = z.infer<typeof ListGatewaysResponseSchema>

export const ListOfOfferingSchema = z.array(OfferingSchema)

export type ListOfOffering = z.infer<typeof ListOfOfferingSchema>

export const ListOfferingsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListOfferings request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
  Offerings: z
    .intersection(
      ListOfOfferingSchema,
      z
        .any()
        .meta({
          description:
            'A list of offerings that are available to this account in the current AWS Region.',
        }),
    )
    .exactOptional(),
})

export type ListOfferingsResponse = z.infer<typeof ListOfferingsResponseSchema>

export const ListOfReservationSchema = z.array(ReservationSchema)

export type ListOfReservation = z.infer<typeof ListOfReservationSchema>

export const ListReservationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that identifies which batch of results that you want to see. For example, you submit a ListReservations request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListReservations request a second time and specify the NextToken value.',
        }),
    )
    .exactOptional(),
  Reservations: z
    .intersection(
      ListOfReservationSchema,
      z
        .any()
        .meta({
          description:
            'A list of all reservations that have been purchased by this account in the current AWS Region.',
        }),
    )
    .exactOptional(),
})

export type ListReservationsResponse = z.infer<typeof ListReservationsResponseSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PurchaseOfferingResponseSchema = z.object({
  Reservation: z.intersection(ReservationSchema, z.any()).exactOptional(),
})

export type PurchaseOfferingResponse = z.infer<typeof PurchaseOfferingResponseSchema>

export const RemoveBridgeOutputResponseSchema = z.object({
  BridgeArn: z.intersection(StringSchema, z.any()).exactOptional(),
  OutputName: z.intersection(StringSchema, z.any()).exactOptional(),
})

export type RemoveBridgeOutputResponse = z.infer<typeof RemoveBridgeOutputResponseSchema>

export const RemoveBridgeSourceResponseSchema = z.object({
  BridgeArn: z.intersection(StringSchema, z.any()).exactOptional(),
  SourceName: z.intersection(StringSchema, z.any()).exactOptional(),
})

export type RemoveBridgeSourceResponse = z.infer<typeof RemoveBridgeSourceResponseSchema>

export const RemoveFlowMediaStreamResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
    )
    .exactOptional(),
  MediaStreamName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the media stream that was removed.' }),
    )
    .exactOptional(),
})

export type RemoveFlowMediaStreamResponse = z.infer<typeof RemoveFlowMediaStreamResponseSchema>

export const RemoveFlowOutputResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the flow that is associated with the output you removed.',
        }),
    )
    .exactOptional(),
  OutputArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the output that was removed.' }),
    )
    .exactOptional(),
})

export type RemoveFlowOutputResponse = z.infer<typeof RemoveFlowOutputResponseSchema>

export const RemoveFlowSourceResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the flow that is associated with the source you removed.',
        }),
    )
    .exactOptional(),
  SourceArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the source that was removed.' }),
    )
    .exactOptional(),
})

export type RemoveFlowSourceResponse = z.infer<typeof RemoveFlowSourceResponseSchema>

export const RemoveFlowVpcInterfaceResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the flow that is associated with the VPC interface you removed.',
        }),
    )
    .exactOptional(),
  NonDeletedNetworkInterfaceIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'IDs of network interfaces associated with the removed VPC interface that Media Connect was unable to remove.',
        }),
    )
    .exactOptional(),
  VpcInterfaceName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the VPC interface that was removed.' }),
    )
    .exactOptional(),
})

export type RemoveFlowVpcInterfaceResponse = z.infer<typeof RemoveFlowVpcInterfaceResponseSchema>

export const RevokeFlowEntitlementResponseSchema = z.object({
  EntitlementArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the entitlement that was revoked.' }),
    )
    .exactOptional(),
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that the entitlement was revoked from.' }),
    )
    .exactOptional(),
})

export type RevokeFlowEntitlementResponse = z.infer<typeof RevokeFlowEntitlementResponseSchema>

export const StartFlowResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that you started.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The status of the flow when the StartFlow process begins.' }),
    )
    .exactOptional(),
})

export type StartFlowResponse = z.infer<typeof StartFlowResponseSchema>

export const StopFlowResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that you stopped.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The status of the flow when the StopFlow process begins.' }),
    )
    .exactOptional(),
})

export type StopFlowResponse = z.infer<typeof StopFlowResponseSchema>

export const UpdateBridgeResponseSchema = z.object({
  Bridge: z.intersection(BridgeSchema, z.any()).exactOptional(),
})

export type UpdateBridgeResponse = z.infer<typeof UpdateBridgeResponseSchema>

export const UpdateBridgeOutputResponseSchema = z.object({
  BridgeArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    )
    .exactOptional(),
  Output: z
    .intersection(BridgeOutputSchema, z.any().meta({ description: 'The output that you updated.' }))
    .exactOptional(),
})

export type UpdateBridgeOutputResponse = z.infer<typeof UpdateBridgeOutputResponseSchema>

export const UpdateBridgeSourceResponseSchema = z.object({
  BridgeArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    )
    .exactOptional(),
  Source: z.intersection(BridgeSourceSchema, z.any()).exactOptional(),
})

export type UpdateBridgeSourceResponse = z.infer<typeof UpdateBridgeSourceResponseSchema>

export const DesiredStateSchema = z.enum(['ACTIVE', 'STANDBY', 'DELETED'])

export type DesiredState = z.infer<typeof DesiredStateSchema>

export const UpdateBridgeStateResponseSchema = z.object({
  BridgeArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the bridge.' }),
    )
    .exactOptional(),
  DesiredState: z
    .intersection(
      DesiredStateSchema,
      z.any().meta({ description: 'The state of the bridge. ACTIVE or STANDBY.' }),
    )
    .exactOptional(),
})

export type UpdateBridgeStateResponse = z.infer<typeof UpdateBridgeStateResponseSchema>

export const UpdateFlowResponseSchema = z.object({
  Flow: z.intersection(FlowSchema, z.any()).exactOptional(),
})

export type UpdateFlowResponse = z.infer<typeof UpdateFlowResponseSchema>

export const UpdateFlowEntitlementResponseSchema = z.object({
  Entitlement: z
    .intersection(
      EntitlementSchema,
      z.any().meta({ description: 'The new configuration of the entitlement that you updated.' }),
    )
    .exactOptional(),
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that this entitlement was granted on.' }),
    )
    .exactOptional(),
})

export type UpdateFlowEntitlementResponse = z.infer<typeof UpdateFlowEntitlementResponseSchema>

export const UpdateFlowMediaStreamResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the flow that is associated with the media stream that you updated.',
        }),
    )
    .exactOptional(),
  MediaStream: z
    .intersection(
      MediaStreamSchema,
      z.any().meta({ description: 'The media stream that you updated.' }),
    )
    .exactOptional(),
})

export type UpdateFlowMediaStreamResponse = z.infer<typeof UpdateFlowMediaStreamResponseSchema>

export const UpdateFlowOutputResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The ARN of the flow that is associated with the updated output.' }),
    )
    .exactOptional(),
  Output: z
    .intersection(
      OutputSchema,
      z.any().meta({ description: 'The new settings of the output that you updated.' }),
    )
    .exactOptional(),
})

export type UpdateFlowOutputResponse = z.infer<typeof UpdateFlowOutputResponseSchema>

export const UpdateFlowSourceResponseSchema = z.object({
  FlowArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the flow that you want to update.' }),
    )
    .exactOptional(),
  Source: z
    .intersection(
      SourceSchema,
      z.any().meta({ description: 'The settings for the source of the flow.' }),
    )
    .exactOptional(),
})

export type UpdateFlowSourceResponse = z.infer<typeof UpdateFlowSourceResponseSchema>

export const UpdateGatewayInstanceResponseSchema = z.object({
  BridgePlacement: z
    .intersection(
      BridgePlacementSchema,
      z
        .any()
        .meta({
          description:
            'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
        }),
    )
    .exactOptional(),
  GatewayInstanceArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
    )
    .exactOptional(),
})

export type UpdateGatewayInstanceResponse = z.infer<typeof UpdateGatewayInstanceResponseSchema>

export const ListOfAddBridgeOutputRequestSchema = z.array(AddBridgeOutputRequestSchema)

export type ListOfAddBridgeOutputRequest = z.infer<typeof ListOfAddBridgeOutputRequestSchema>

export const AddBridgeOutputsRequestSchema = z
  .object({
    Outputs: z.intersection(
      ListOfAddBridgeOutputRequestSchema,
      z.any().meta({ description: 'The outputs that you want to add to this bridge.' }),
    ),
  })
  .meta({ description: 'A request to add outputs to the specified bridge.' })

export type AddBridgeOutputsRequest = z.infer<typeof AddBridgeOutputsRequestSchema>

export const ListOfAddBridgeSourceRequestSchema = z.array(AddBridgeSourceRequestSchema)

export type ListOfAddBridgeSourceRequest = z.infer<typeof ListOfAddBridgeSourceRequestSchema>

export const AddBridgeSourcesRequestSchema = z
  .object({
    Sources: z.intersection(
      ListOfAddBridgeSourceRequestSchema,
      z.any().meta({ description: 'The sources that you want to add to this bridge.' }),
    ),
  })
  .meta({ description: 'A request to add sources to the specified bridge.' })

export type AddBridgeSourcesRequest = z.infer<typeof AddBridgeSourcesRequestSchema>

export const AddEgressGatewayBridgeRequestSchema = z.object({
  MaxBitrate: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The maximum expected bitrate (in bps).' }),
  ),
})

export type AddEgressGatewayBridgeRequest = z.infer<typeof AddEgressGatewayBridgeRequestSchema>

export const ListOfAddMediaStreamRequestSchema = z.array(AddMediaStreamRequestSchema)

export type ListOfAddMediaStreamRequest = z.infer<typeof ListOfAddMediaStreamRequestSchema>

export const AddFlowMediaStreamsRequestSchema = z
  .object({
    MediaStreams: z.intersection(
      ListOfAddMediaStreamRequestSchema,
      z.any().meta({ description: 'The media streams that you want to add to the flow.' }),
    ),
  })
  .meta({ description: 'A request to add media streams to the flow.' })

export type AddFlowMediaStreamsRequest = z.infer<typeof AddFlowMediaStreamsRequestSchema>

export const ListOfAddOutputRequestSchema = z.array(AddOutputRequestSchema)

export type ListOfAddOutputRequest = z.infer<typeof ListOfAddOutputRequestSchema>

export const AddFlowOutputsRequestSchema = z
  .object({
    Outputs: z.intersection(
      ListOfAddOutputRequestSchema,
      z.any().meta({ description: 'A list of outputs that you want to add.' }),
    ),
  })
  .meta({ description: 'A request to add outputs to the specified flow.' })

export type AddFlowOutputsRequest = z.infer<typeof AddFlowOutputsRequestSchema>

export const ListOfSetSourceRequestSchema = z.array(SetSourceRequestSchema)

export type ListOfSetSourceRequest = z.infer<typeof ListOfSetSourceRequestSchema>

export const AddFlowSourcesRequestSchema = z
  .object({
    Sources: z.intersection(
      ListOfSetSourceRequestSchema,
      z.any().meta({ description: 'A list of sources that you want to add.' }),
    ),
  })
  .meta({ description: 'A request to add sources to the flow.' })

export type AddFlowSourcesRequest = z.infer<typeof AddFlowSourcesRequestSchema>

export const ListOfVpcInterfaceRequestSchema = z.array(VpcInterfaceRequestSchema)

export type ListOfVpcInterfaceRequest = z.infer<typeof ListOfVpcInterfaceRequestSchema>

export const AddFlowVpcInterfacesRequestSchema = z
  .object({
    VpcInterfaces: z.intersection(
      ListOfVpcInterfaceRequestSchema,
      z.any().meta({ description: 'A list of VPC interfaces that you want to add.' }),
    ),
  })
  .meta({ description: 'A request to add VPC interfaces to the flow.' })

export type AddFlowVpcInterfacesRequest = z.infer<typeof AddFlowVpcInterfacesRequestSchema>

export const AddIngressGatewayBridgeRequestSchema = z.object({
  MaxBitrate: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The maximum expected bitrate (in bps).' }),
  ),
  MaxOutputs: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The maximum number of expected outputs.' }),
  ),
})

export type AddIngressGatewayBridgeRequest = z.infer<typeof AddIngressGatewayBridgeRequestSchema>

export const AddMaintenanceSchema = z
  .object({
    MaintenanceDay: z.intersection(
      MaintenanceDaySchema,
      z
        .any()
        .meta({
          description:
            'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
        }),
    ),
    MaintenanceStartHour: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
        }),
    ),
  })
  .meta({ description: 'Create maintenance setting for a flow' })

export type AddMaintenance = z.infer<typeof AddMaintenanceSchema>

export const CreateBridgeRequestSchema = z
  .object({
    EgressGatewayBridge: z
      .intersection(
        AddEgressGatewayBridgeRequestSchema,
        z
          .any()
          .meta({
            description:
              'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
          }),
      )
      .exactOptional(),
    IngressGatewayBridge: z
      .intersection(
        AddIngressGatewayBridgeRequestSchema,
        z
          .any()
          .meta({
            description:
              'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the bridge. This name can not be modified after the bridge is created.',
        }),
    ),
    Outputs: z
      .intersection(
        ListOfAddBridgeOutputRequestSchema,
        z.any().meta({ description: 'The outputs that you want to add to this bridge.' }),
      )
      .exactOptional(),
    PlacementArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The bridge placement Amazon Resource Number (ARN).' }),
    ),
    SourceFailoverConfig: z
      .intersection(
        FailoverConfigSchema,
        z.any().meta({ description: 'The settings for source failover.' }),
      )
      .exactOptional(),
    Sources: z.intersection(
      ListOfAddBridgeSourceRequestSchema,
      z.any().meta({ description: 'The sources that you want to add to this bridge.' }),
    ),
  })
  .meta({ description: 'Creates a new bridge. The request must include one source.' })

export type CreateBridgeRequest = z.infer<typeof CreateBridgeRequestSchema>

export const ListOfGrantEntitlementRequestSchema = z.array(GrantEntitlementRequestSchema)

export type ListOfGrantEntitlementRequest = z.infer<typeof ListOfGrantEntitlementRequestSchema>

export const CreateFlowRequestSchema = z
  .object({
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
          }),
      )
      .exactOptional(),
    Entitlements: z
      .intersection(
        ListOfGrantEntitlementRequestSchema,
        z.any().meta({ description: 'The entitlements that you want to grant on a flow.' }),
      )
      .exactOptional(),
    MediaStreams: z
      .intersection(
        ListOfAddMediaStreamRequestSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the flow.' })),
    Outputs: z
      .intersection(
        ListOfAddOutputRequestSchema,
        z.any().meta({ description: 'The outputs that you want to add to this flow.' }),
      )
      .exactOptional(),
    Source: z.intersection(SetSourceRequestSchema, z.any()).exactOptional(),
    SourceFailoverConfig: z.intersection(FailoverConfigSchema, z.any()).exactOptional(),
    Sources: z.intersection(ListOfSetSourceRequestSchema, z.any()).exactOptional(),
    VpcInterfaces: z
      .intersection(
        ListOfVpcInterfaceRequestSchema,
        z.any().meta({ description: 'The VPC interfaces you want on the flow.' }),
      )
      .exactOptional(),
    Maintenance: z.intersection(AddMaintenanceSchema, z.any()).exactOptional(),
  })
  .meta({
    description:
      'Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).',
  })

export type CreateFlowRequest = z.infer<typeof CreateFlowRequestSchema>

export const CreateGatewayRequestSchema = z
  .object({
    EgressCidrBlocks: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the gateway. This name can not be modified after the gateway is created.',
        }),
    ),
    Networks: z.intersection(
      ListOfGatewayNetworkSchema,
      z.any().meta({ description: 'The list of networks that you want to add.' }),
    ),
  })
  .meta({
    description: 'Creates a new gateway. The request must include at least one network (up to 4).',
  })

export type CreateGatewayRequest = z.infer<typeof CreateGatewayRequestSchema>

export const DeleteBridgeRequestSchema = z.object({})

export type DeleteBridgeRequest = z.infer<typeof DeleteBridgeRequestSchema>

export const DeleteFlowRequestSchema = z.object({})

export type DeleteFlowRequest = z.infer<typeof DeleteFlowRequestSchema>

export const DeleteGatewayRequestSchema = z.object({})

export type DeleteGatewayRequest = z.infer<typeof DeleteGatewayRequestSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DeregisterGatewayInstanceRequestSchema = z.object({})

export type DeregisterGatewayInstanceRequest = z.infer<
  typeof DeregisterGatewayInstanceRequestSchema
>

export const DescribeBridgeRequestSchema = z.object({})

export type DescribeBridgeRequest = z.infer<typeof DescribeBridgeRequestSchema>

export const DescribeFlowRequestSchema = z.object({})

export type DescribeFlowRequest = z.infer<typeof DescribeFlowRequestSchema>

export const DescribeGatewayInstanceRequestSchema = z.object({})

export type DescribeGatewayInstanceRequest = z.infer<typeof DescribeGatewayInstanceRequestSchema>

export const DescribeGatewayRequestSchema = z.object({})

export type DescribeGatewayRequest = z.infer<typeof DescribeGatewayRequestSchema>

export const DescribeOfferingRequestSchema = z.object({})

export type DescribeOfferingRequest = z.infer<typeof DescribeOfferingRequestSchema>

export const DescribeReservationRequestSchema = z.object({})

export type DescribeReservationRequest = z.infer<typeof DescribeReservationRequestSchema>

export const GrantFlowEntitlementsRequestSchema = z
  .object({
    Entitlements: z.intersection(
      ListOfGrantEntitlementRequestSchema,
      z.any().meta({ description: 'The list of entitlements that you want to grant.' }),
    ),
  })
  .meta({ description: 'A request to grant entitlements on a flow.' })

export type GrantFlowEntitlementsRequest = z.infer<typeof GrantFlowEntitlementsRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListBridgesRequestSchema = z.object({})

export type ListBridgesRequest = z.infer<typeof ListBridgesRequestSchema>

export const ListEntitlementsRequestSchema = z.object({})

export type ListEntitlementsRequest = z.infer<typeof ListEntitlementsRequestSchema>

export const ListFlowsRequestSchema = z.object({})

export type ListFlowsRequest = z.infer<typeof ListFlowsRequestSchema>

export const ListGatewayInstancesRequestSchema = z.object({})

export type ListGatewayInstancesRequest = z.infer<typeof ListGatewayInstancesRequestSchema>

export const ListGatewaysRequestSchema = z.object({})

export type ListGatewaysRequest = z.infer<typeof ListGatewaysRequestSchema>

export const ListOfferingsRequestSchema = z.object({})

export type ListOfferingsRequest = z.infer<typeof ListOfferingsRequestSchema>

export const ListReservationsRequestSchema = z.object({})

export type ListReservationsRequest = z.infer<typeof ListReservationsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PurchaseOfferingRequestSchema = z
  .object({
    ReservationName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name that you want to use for the reservation.' }),
    ),
    Start: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
        }),
    ),
  })
  .meta({ description: 'A request to purchase a offering.' })

export type PurchaseOfferingRequest = z.infer<typeof PurchaseOfferingRequestSchema>

export const RemoveBridgeOutputRequestSchema = z.object({})

export type RemoveBridgeOutputRequest = z.infer<typeof RemoveBridgeOutputRequestSchema>

export const RemoveBridgeSourceRequestSchema = z.object({})

export type RemoveBridgeSourceRequest = z.infer<typeof RemoveBridgeSourceRequestSchema>

export const RemoveFlowMediaStreamRequestSchema = z.object({})

export type RemoveFlowMediaStreamRequest = z.infer<typeof RemoveFlowMediaStreamRequestSchema>

export const RemoveFlowOutputRequestSchema = z.object({})

export type RemoveFlowOutputRequest = z.infer<typeof RemoveFlowOutputRequestSchema>

export const RemoveFlowSourceRequestSchema = z.object({})

export type RemoveFlowSourceRequest = z.infer<typeof RemoveFlowSourceRequestSchema>

export const RemoveFlowVpcInterfaceRequestSchema = z.object({})

export type RemoveFlowVpcInterfaceRequest = z.infer<typeof RemoveFlowVpcInterfaceRequestSchema>

export const RevokeFlowEntitlementRequestSchema = z.object({})

export type RevokeFlowEntitlementRequest = z.infer<typeof RevokeFlowEntitlementRequestSchema>

export const StartFlowRequestSchema = z.object({})

export type StartFlowRequest = z.infer<typeof StartFlowRequestSchema>

export const StopFlowRequestSchema = z.object({})

export type StopFlowRequest = z.infer<typeof StopFlowRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
    ),
  })
  .meta({
    description:
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
  })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateBridgeFlowSourceRequestSchema = z
  .object({
    FlowArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the cloud flow to use as a source of this bridge.' }),
      )
      .exactOptional(),
    FlowVpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Update the flow source of the bridge.' })

export type UpdateBridgeFlowSourceRequest = z.infer<typeof UpdateBridgeFlowSourceRequestSchema>

export const UpdateBridgeNetworkOutputRequestSchema = z
  .object({
    IpAddress: z
      .intersection(StringSchema, z.any().meta({ description: 'The network output IP Address.' }))
      .exactOptional(),
    NetworkName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The network output's gateway network name." }),
      )
      .exactOptional(),
    Port: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The network output port.' }))
      .exactOptional(),
    Protocol: z
      .intersection(ProtocolSchema, z.any().meta({ description: 'The network output protocol.' }))
      .exactOptional(),
    Ttl: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The network output TTL.' }))
      .exactOptional(),
  })
  .meta({ description: 'Update an existing network output.' })

export type UpdateBridgeNetworkOutputRequest = z.infer<
  typeof UpdateBridgeNetworkOutputRequestSchema
>

export const UpdateBridgeNetworkSourceRequestSchema = z
  .object({
    MulticastIp: z
      .intersection(StringSchema, z.any().meta({ description: 'The network source multicast IP.' }))
      .exactOptional(),
    NetworkName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The network source's gateway network name." }),
      )
      .exactOptional(),
    Port: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The network source port.' }))
      .exactOptional(),
    Protocol: z
      .intersection(ProtocolSchema, z.any().meta({ description: 'The network source protocol.' }))
      .exactOptional(),
  })
  .meta({ description: 'Update the network source of the bridge.' })

export type UpdateBridgeNetworkSourceRequest = z.infer<
  typeof UpdateBridgeNetworkSourceRequestSchema
>

export const UpdateBridgeOutputRequestSchema = z
  .object({
    NetworkOutput: z.intersection(UpdateBridgeNetworkOutputRequestSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The fields that you want to update in the bridge output.' })

export type UpdateBridgeOutputRequest = z.infer<typeof UpdateBridgeOutputRequestSchema>

export const UpdateEgressGatewayBridgeRequestSchema = z.object({
  MaxBitrate: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'Update an existing egress-type bridge.' }),
    )
    .exactOptional(),
})

export type UpdateEgressGatewayBridgeRequest = z.infer<
  typeof UpdateEgressGatewayBridgeRequestSchema
>

export const UpdateIngressGatewayBridgeRequestSchema = z.object({
  MaxBitrate: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum expected bitrate (in bps).' }),
    )
    .exactOptional(),
  MaxOutputs: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of expected outputs.' }),
    )
    .exactOptional(),
})

export type UpdateIngressGatewayBridgeRequest = z.infer<
  typeof UpdateIngressGatewayBridgeRequestSchema
>

export const UpdateFailoverConfigSchema = z
  .object({
    FailoverMode: z
      .intersection(
        FailoverModeSchema,
        z
          .any()
          .meta({
            description:
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
          }),
      )
      .exactOptional(),
    RecoveryWindow: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Recovery window time to look for dash-7 packets' }),
      )
      .exactOptional(),
    SourcePriority: z
      .intersection(
        SourcePrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
          }),
      )
      .exactOptional(),
    State: z.intersection(StateSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The settings for source failover.' })

export type UpdateFailoverConfig = z.infer<typeof UpdateFailoverConfigSchema>

export const UpdateBridgeRequestSchema = z
  .object({
    EgressGatewayBridge: z
      .intersection(UpdateEgressGatewayBridgeRequestSchema, z.any())
      .exactOptional(),
    IngressGatewayBridge: z
      .intersection(UpdateIngressGatewayBridgeRequestSchema, z.any())
      .exactOptional(),
    SourceFailoverConfig: z.intersection(UpdateFailoverConfigSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A request to update the bridge.' })

export type UpdateBridgeRequest = z.infer<typeof UpdateBridgeRequestSchema>

export const UpdateBridgeSourceRequestSchema = z
  .object({
    FlowSource: z.intersection(UpdateBridgeFlowSourceRequestSchema, z.any()).exactOptional(),
    NetworkSource: z.intersection(UpdateBridgeNetworkSourceRequestSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'The fields that you want to update in the bridge source.' })

export type UpdateBridgeSourceRequest = z.infer<typeof UpdateBridgeSourceRequestSchema>

export const UpdateBridgeStateRequestSchema = z
  .object({ DesiredState: z.intersection(DesiredStateSchema, z.any()) })
  .meta({ description: 'A request to update the bridge state.' })

export type UpdateBridgeStateRequest = z.infer<typeof UpdateBridgeStateRequestSchema>

export const UpdateEncryptionSchema = z
  .object({
    Algorithm: z
      .intersection(
        AlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
          }),
      )
      .exactOptional(),
    ConstantInitializationVector: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    KeyType: z
      .intersection(
        KeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the encryption of the flow.' })

export type UpdateEncryption = z.infer<typeof UpdateEncryptionSchema>

export const UpdateFlowEntitlementRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        UpdateEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption that will be used on the output associated with this entitlement. Allowable encryption types: static-key, speke.',
          }),
      )
      .exactOptional(),
    EntitlementStatus: z
      .intersection(
        EntitlementStatusSchema,
        z
          .any()
          .meta({
            description:
              'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
          }),
      )
      .exactOptional(),
    Subscribers: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The entitlement fields that you want to update.' })

export type UpdateFlowEntitlementRequest = z.infer<typeof UpdateFlowEntitlementRequestSchema>

export const UpdateFlowMediaStreamRequestSchema = z
  .object({
    Attributes: z
      .intersection(
        MediaStreamAttributesRequestSchema,
        z
          .any()
          .meta({ description: 'The attributes that you want to assign to the media stream.' }),
      )
      .exactOptional(),
    ClockRate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'Description' }))
      .exactOptional(),
    MediaStreamType: z
      .intersection(
        MediaStreamTypeSchema,
        z.any().meta({ description: 'The type of media stream.' }),
      )
      .exactOptional(),
    VideoFormat: z
      .intersection(StringSchema, z.any().meta({ description: 'The resolution of the video.' }))
      .exactOptional(),
  })
  .meta({ description: 'The fields that you want to update in the media stream.' })

export type UpdateFlowMediaStreamRequest = z.infer<typeof UpdateFlowMediaStreamRequestSchema>

export const UpdateFlowOutputRequestSchema = z
  .object({
    CidrAllowList: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IP address where you want to send the output.' }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        UpdateEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
          }),
      )
      .exactOptional(),
    MaxLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
      )
      .exactOptional(),
    MediaStreamOutputConfigurations: z
      .intersection(
        ListOfMediaStreamOutputConfigurationRequestSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that are associated with the output, and the parameters for those associations.',
          }),
      )
      .exactOptional(),
    MinLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The port to use when content is distributed to this output.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolSchema,
        z.any().meta({ description: 'The protocol to use for the output.' }),
      )
      .exactOptional(),
    RemoteId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The remote ID for the Zixi-pull stream.' }),
      )
      .exactOptional(),
    SenderControlPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SenderIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SmoothingLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
          }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
      )
      .exactOptional(),
    VpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The fields that you want to update in the output.' })

export type UpdateFlowOutputRequest = z.infer<typeof UpdateFlowOutputRequestSchema>

export const UpdateMaintenanceSchema = z
  .object({
    MaintenanceDay: z
      .intersection(
        MaintenanceDaySchema,
        z
          .any()
          .meta({
            description:
              'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
          }),
      )
      .exactOptional(),
    MaintenanceScheduledDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
          }),
      )
      .exactOptional(),
    MaintenanceStartHour: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Update maintenance setting for a flow' })

export type UpdateMaintenance = z.infer<typeof UpdateMaintenanceSchema>

export const UpdateFlowRequestSchema = z
  .object({
    SourceFailoverConfig: z.intersection(UpdateFailoverConfigSchema, z.any()).exactOptional(),
    Maintenance: z.intersection(UpdateMaintenanceSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A request to update flow.' })

export type UpdateFlowRequest = z.infer<typeof UpdateFlowRequestSchema>

export const UpdateGatewayBridgeSourceRequestSchema = z
  .object({
    BridgeArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the bridge feeding this flow.' }),
      )
      .exactOptional(),
    VpcInterfaceAttachment: z
      .intersection(
        VpcInterfaceAttachmentSchema,
        z
          .any()
          .meta({
            description: 'The name of the VPC interface attachment to use for this bridge source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The source configuration for cloud flows receiving a stream from a bridge.',
  })

export type UpdateGatewayBridgeSourceRequest = z.infer<
  typeof UpdateGatewayBridgeSourceRequestSchema
>

export const UpdateFlowSourceRequestSchema = z
  .object({
    Decryption: z
      .intersection(
        UpdateEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption used on the content ingested from this source. Allowable encryption types: static-key.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
          }),
      )
      .exactOptional(),
    EntitlementArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
          }),
      )
      .exactOptional(),
    IngestPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The port that the flow will be listening on for incoming content.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
          }),
      )
      .exactOptional(),
    MaxLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
          }),
      )
      .exactOptional(),
    MaxSyncBuffer: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
          }),
      )
      .exactOptional(),
    MediaStreamSourceConfigurations: z
      .intersection(
        ListOfMediaStreamSourceConfigurationRequestSchema,
        z
          .any()
          .meta({
            description:
              'The media streams that are associated with the source, and the parameters for those associations.',
          }),
      )
      .exactOptional(),
    MinLatency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
          }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolSchema,
        z.any().meta({ description: 'The protocol that is used by the source.' }),
      )
      .exactOptional(),
    SenderControlPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SenderIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the flow communicates with to initiate connection with the sender.',
          }),
      )
      .exactOptional(),
    SourceListenerAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Source IP or domain name for SRT-caller protocol.' }),
      )
      .exactOptional(),
    SourceListenerPort: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Source port for SRT-caller protocol.' }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
          }),
      )
      .exactOptional(),
    VpcInterfaceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the VPC interface to use for this source.' }),
      )
      .exactOptional(),
    WhitelistCidr: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          }),
      )
      .exactOptional(),
    GatewayBridgeSource: z
      .intersection(
        UpdateGatewayBridgeSourceRequestSchema,
        z
          .any()
          .meta({
            description:
              'The source configuration for cloud flows receiving a stream from a bridge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update the source of a flow.' })

export type UpdateFlowSourceRequest = z.infer<typeof UpdateFlowSourceRequestSchema>

export const UpdateGatewayInstanceRequestSchema = z
  .object({
    BridgePlacement: z
      .intersection(
        BridgePlacementSchema,
        z
          .any()
          .meta({
            description:
              'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update gateway instance state.' })

export type UpdateGatewayInstanceRequest = z.infer<typeof UpdateGatewayInstanceRequestSchema>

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

export const postV1BridgesBridgeArnOutputsHandler = defineHandler({
  param: z.object({ bridgeArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    outputs: z
      .array(AddBridgeOutputRequestSchema)
      .meta({ description: 'The outputs that you want to add to this bridge.' }),
  }),
  response: AddBridgeOutputsResponseSchema,
})

export const postV1BridgesBridgeArnSourcesHandler = defineHandler({
  param: z.object({ bridgeArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sources: z
      .array(AddBridgeSourceRequestSchema)
      .meta({ description: 'The sources that you want to add to this bridge.' }),
  }),
  response: AddBridgeSourcesResponseSchema,
})

export const postV1FlowsFlowArnMediaStreamsHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    mediaStreams: z
      .array(AddMediaStreamRequestSchema)
      .meta({ description: 'The media streams that you want to add to the flow.' }),
  }),
  response: AddFlowMediaStreamsResponseSchema,
})

export const postV1FlowsFlowArnOutputsHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    outputs: z
      .array(AddOutputRequestSchema)
      .meta({ description: 'A list of outputs that you want to add.' }),
  }),
  response: AddFlowOutputsResponseSchema,
})

export const postV1FlowsFlowArnSourceHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sources: z
      .array(SetSourceRequestSchema)
      .meta({ description: 'A list of sources that you want to add.' }),
  }),
  response: AddFlowSourcesResponseSchema,
})

export const postV1FlowsFlowArnVpcInterfacesHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    vpcInterfaces: z
      .array(VpcInterfaceRequestSchema)
      .meta({ description: 'A list of VPC interfaces that you want to add.' }),
  }),
  response: AddFlowVpcInterfacesResponseSchema,
})

export const getV1BridgesHandler = defineHandler({
  query: z.object({
    filterArn: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListBridgesResponseSchema,
})

export const postV1BridgesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    egressGatewayBridge: z
      .object({
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The maximum expected bitrate (in bps).' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
      })
      .exactOptional(),
    ingressGatewayBridge: z
      .object({
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The maximum expected bitrate (in bps).' }),
          )
          .exactOptional(),
        MaxOutputs: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The maximum number of expected outputs.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the bridge. This name can not be modified after the bridge is created.',
      }),
    outputs: z
      .array(AddBridgeOutputRequestSchema)
      .meta({ description: 'The outputs that you want to add to this bridge.' })
      .exactOptional(),
    placementArn: z
      .string()
      .meta({ description: 'The bridge placement Amazon Resource Number (ARN).' }),
    sourceFailoverConfig: z
      .object({
        FailoverMode: z
          .intersection(
            FailoverModeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
              }),
          )
          .exactOptional(),
        RecoveryWindow: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Search window time to look for dash-7 packets' }),
          )
          .exactOptional(),
        SourcePriority: z
          .intersection(
            SourcePrioritySchema,
            z
              .any()
              .meta({
                description:
                  'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
              }),
          )
          .exactOptional(),
        State: z.intersection(StateSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'The settings for source failover.' })
      .exactOptional(),
    sources: z
      .array(AddBridgeSourceRequestSchema)
      .meta({ description: 'The sources that you want to add to this bridge.' }),
  }),
  response: CreateBridgeResponseSchema,
})

export const getV1FlowsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListFlowsResponseSchema,
})

export const postV1FlowsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    availabilityZone: z
      .string()
      .meta({
        description:
          'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
      })
      .exactOptional(),
    entitlements: z
      .array(GrantEntitlementRequestSchema)
      .meta({ description: 'The entitlements that you want to grant on a flow.' })
      .exactOptional(),
    mediaStreams: z
      .array(AddMediaStreamRequestSchema)
      .meta({
        description:
          'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the flow.' }),
    outputs: z
      .array(AddOutputRequestSchema)
      .meta({ description: 'The outputs that you want to add to this flow.' })
      .exactOptional(),
    source: z
      .object({
        Decryption: z
          .intersection(
            EncryptionSchema,
            z
              .any()
              .meta({
                description:
                  'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
              }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
              }),
          )
          .exactOptional(),
        EntitlementArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
              }),
          )
          .exactOptional(),
        IngestPort: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description: 'The port that the flow will be listening on for incoming content.',
              }),
          )
          .exactOptional(),
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
              }),
          )
          .exactOptional(),
        MaxLatency: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
              }),
          )
          .exactOptional(),
        MaxSyncBuffer: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The size of the buffer (in milliseconds) to use to sync incoming source data.',
              }),
          )
          .exactOptional(),
        MediaStreamSourceConfigurations: z
          .intersection(
            ListOfMediaStreamSourceConfigurationRequestSchema,
            z
              .any()
              .meta({
                description:
                  'The media streams that are associated with the source, and the parameters for those associations.',
              }),
          )
          .exactOptional(),
        MinLatency: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
              }),
          )
          .exactOptional(),
        Name: z
          .intersection(StringSchema, z.any().meta({ description: 'The name of the source.' }))
          .exactOptional(),
        Protocol: z
          .intersection(
            ProtocolSchema,
            z.any().meta({ description: 'The protocol that is used by the source.' }),
          )
          .exactOptional(),
        SenderControlPort: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The port that the flow uses to send outbound requests to initiate connection with the sender.',
              }),
          )
          .exactOptional(),
        SenderIpAddress: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The IP address that the flow communicates with to initiate connection with the sender.',
              }),
          )
          .exactOptional(),
        SourceListenerAddress: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'Source IP or domain name for SRT-caller protocol.' }),
          )
          .exactOptional(),
        SourceListenerPort: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Source port for SRT-caller protocol.' }),
          )
          .exactOptional(),
        StreamId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
              }),
          )
          .exactOptional(),
        VpcInterfaceName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the VPC interface to use for this source.' }),
          )
          .exactOptional(),
        WhitelistCidr: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
              }),
          )
          .exactOptional(),
        GatewayBridgeSource: z
          .intersection(
            SetGatewayBridgeSourceRequestSchema,
            z
              .any()
              .meta({
                description:
                  'The source configuration for cloud flows receiving a stream from a bridge.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The settings for the source of the flow.' })
      .exactOptional(),
    sourceFailoverConfig: z
      .object({
        FailoverMode: z
          .intersection(
            FailoverModeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
              }),
          )
          .exactOptional(),
        RecoveryWindow: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Search window time to look for dash-7 packets' }),
          )
          .exactOptional(),
        SourcePriority: z
          .intersection(
            SourcePrioritySchema,
            z
              .any()
              .meta({
                description:
                  'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
              }),
          )
          .exactOptional(),
        State: z.intersection(StateSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'The settings for source failover.' })
      .exactOptional(),
    sources: z.array(SetSourceRequestSchema).meta({ description: '' }).exactOptional(),
    vpcInterfaces: z
      .array(VpcInterfaceRequestSchema)
      .meta({ description: 'The VPC interfaces you want on the flow.' })
      .exactOptional(),
    maintenance: z
      .object({
        MaintenanceDay: z
          .intersection(
            MaintenanceDaySchema,
            z
              .any()
              .meta({
                description:
                  'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
              }),
          )
          .exactOptional(),
        MaintenanceStartHour: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Create maintenance setting for a flow' })
      .exactOptional(),
  }),
  response: CreateFlowResponseSchema,
})

export const getV1GatewaysHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListGatewaysResponseSchema,
})

export const postV1GatewaysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    egressCidrBlocks: z
      .array(StringSchema)
      .meta({
        description:
          'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the gateway. This name can not be modified after the gateway is created.',
      }),
    networks: z
      .array(GatewayNetworkSchema)
      .meta({ description: 'The list of networks that you want to add.' }),
  }),
  response: CreateGatewayResponseSchema,
})

export const getV1BridgesBridgeArnHandler = defineHandler({
  param: z.object({ bridgeArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBridgeResponseSchema,
})

export const putV1BridgesBridgeArnHandler = defineHandler({
  param: z.object({ bridgeArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    egressGatewayBridge: z
      .object({
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Update an existing egress-type bridge.' }),
          )
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    ingressGatewayBridge: z
      .object({
        MaxBitrate: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The maximum expected bitrate (in bps).' }),
          )
          .exactOptional(),
        MaxOutputs: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The maximum number of expected outputs.' }),
          )
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    sourceFailoverConfig: z
      .object({
        FailoverMode: z
          .intersection(
            FailoverModeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
              }),
          )
          .exactOptional(),
        RecoveryWindow: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Recovery window time to look for dash-7 packets' }),
          )
          .exactOptional(),
        SourcePriority: z
          .intersection(
            SourcePrioritySchema,
            z
              .any()
              .meta({
                description:
                  'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
              }),
          )
          .exactOptional(),
        State: z.intersection(StateSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'The settings for source failover.' })
      .exactOptional(),
  }),
  response: UpdateBridgeResponseSchema,
})

export const deleteV1BridgesBridgeArnHandler = defineHandler({
  param: z.object({ bridgeArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBridgeResponseSchema,
})

export const getV1FlowsFlowArnHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeFlowResponseSchema,
})

export const putV1FlowsFlowArnHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sourceFailoverConfig: z
      .object({
        FailoverMode: z
          .intersection(
            FailoverModeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
              }),
          )
          .exactOptional(),
        RecoveryWindow: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Recovery window time to look for dash-7 packets' }),
          )
          .exactOptional(),
        SourcePriority: z
          .intersection(
            SourcePrioritySchema,
            z
              .any()
              .meta({
                description:
                  'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
              }),
          )
          .exactOptional(),
        State: z.intersection(StateSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'The settings for source failover.' })
      .exactOptional(),
    maintenance: z
      .object({
        MaintenanceDay: z
          .intersection(
            MaintenanceDaySchema,
            z
              .any()
              .meta({
                description:
                  'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
              }),
          )
          .exactOptional(),
        MaintenanceScheduledDate: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
              }),
          )
          .exactOptional(),
        MaintenanceStartHour: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Update maintenance setting for a flow' })
      .exactOptional(),
  }),
  response: UpdateFlowResponseSchema,
})

export const deleteV1FlowsFlowArnHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteFlowResponseSchema,
})

export const getV1GatewaysGatewayArnHandler = defineHandler({
  param: z.object({ gatewayArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeGatewayResponseSchema,
})

export const deleteV1GatewaysGatewayArnHandler = defineHandler({
  param: z.object({ gatewayArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteGatewayResponseSchema,
})

export const getV1GatewayInstancesGatewayInstanceArnHandler = defineHandler({
  param: z.object({ gatewayInstanceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeGatewayInstanceResponseSchema,
})

export const putV1GatewayInstancesGatewayInstanceArnHandler = defineHandler({
  param: z.object({ gatewayInstanceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    bridgePlacement: z
      .enum(['AVAILABLE', 'LOCKED'])
      .meta({
        description:
          'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
      })
      .exactOptional(),
  }),
  response: UpdateGatewayInstanceResponseSchema,
})

export const deleteV1GatewayInstancesGatewayInstanceArnHandler = defineHandler({
  param: z.object({ gatewayInstanceArn: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeregisterGatewayInstanceResponseSchema,
})

export const getV1OfferingsOfferingArnHandler = defineHandler({
  param: z.object({ offeringArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeOfferingResponseSchema,
})

export const postV1OfferingsOfferingArnHandler = defineHandler({
  param: z.object({ offeringArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    reservationName: z
      .string()
      .meta({ description: 'The name that you want to use for the reservation.' }),
    start: z
      .string()
      .meta({
        description:
          "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
      }),
  }),
  response: PurchaseOfferingResponseSchema,
})

export const getV1ReservationsReservationArnHandler = defineHandler({
  param: z.object({ reservationArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeReservationResponseSchema,
})

export const postV1FlowsFlowArnEntitlementsHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    entitlements: z
      .array(GrantEntitlementRequestSchema)
      .meta({ description: 'The list of entitlements that you want to grant.' }),
  }),
  response: GrantFlowEntitlementsResponseSchema,
})

export const getV1EntitlementsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListEntitlementsResponseSchema,
})

export const getV1GatewayInstancesHandler = defineHandler({
  query: z.object({
    filterArn: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListGatewayInstancesResponseSchema,
})

export const getV1OfferingsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListOfferingsResponseSchema,
})

export const getV1ReservationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  }),
  response: ListReservationsResponseSchema,
})

export const putV1BridgesBridgeArnOutputsOutputNameHandler = defineHandler({
  param: z.object({ bridgeArn: z.string(), outputName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    networkOutput: z
      .object({
        IpAddress: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The network output IP Address.' }),
          )
          .exactOptional(),
        NetworkName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: "The network output's gateway network name." }),
          )
          .exactOptional(),
        Port: z
          .intersection(IntegerSchema, z.any().meta({ description: 'The network output port.' }))
          .exactOptional(),
        Protocol: z
          .intersection(
            ProtocolSchema,
            z.any().meta({ description: 'The network output protocol.' }),
          )
          .exactOptional(),
        Ttl: z
          .intersection(IntegerSchema, z.any().meta({ description: 'The network output TTL.' }))
          .exactOptional(),
      })
      .meta({ description: 'Update an existing network output.' })
      .exactOptional(),
  }),
  response: UpdateBridgeOutputResponseSchema,
})

export const deleteV1BridgesBridgeArnOutputsOutputNameHandler = defineHandler({
  param: z.object({ bridgeArn: z.string(), outputName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RemoveBridgeOutputResponseSchema,
})

export const putV1BridgesBridgeArnSourcesSourceNameHandler = defineHandler({
  param: z.object({ bridgeArn: z.string(), sourceName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowSource: z
      .object({
        FlowArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the cloud flow to use as a source of this bridge.',
              }),
          )
          .exactOptional(),
        FlowVpcInterfaceAttachment: z
          .intersection(
            VpcInterfaceAttachmentSchema,
            z
              .any()
              .meta({
                description: 'The name of the VPC interface attachment to use for this source.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Update the flow source of the bridge.' })
      .exactOptional(),
    networkSource: z
      .object({
        MulticastIp: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The network source multicast IP.' }),
          )
          .exactOptional(),
        NetworkName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: "The network source's gateway network name." }),
          )
          .exactOptional(),
        Port: z
          .intersection(IntegerSchema, z.any().meta({ description: 'The network source port.' }))
          .exactOptional(),
        Protocol: z
          .intersection(
            ProtocolSchema,
            z.any().meta({ description: 'The network source protocol.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Update the network source of the bridge.' })
      .exactOptional(),
  }),
  response: UpdateBridgeSourceResponseSchema,
})

export const deleteV1BridgesBridgeArnSourcesSourceNameHandler = defineHandler({
  param: z.object({ bridgeArn: z.string(), sourceName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RemoveBridgeSourceResponseSchema,
})

export const putV1FlowsFlowArnMediaStreamsMediaStreamNameHandler = defineHandler({
  param: z.object({ flowArn: z.string(), mediaStreamName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    attributes: z
      .object({
        Fmtp: z
          .intersection(
            FmtpRequestSchema,
            z
              .any()
              .meta({
                description: 'The settings that you want to use to define the media stream.',
              }),
          )
          .exactOptional(),
        Lang: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The audio language, in a format that is recognized by the receiver.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Attributes that are related to the media stream.' })
      .exactOptional(),
    clockRate: z
      .int()
      .meta({
        description:
          'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description' }).exactOptional(),
    mediaStreamType: z
      .enum(['video', 'audio', 'ancillary-data'])
      .meta({ description: 'The type of media stream.' })
      .exactOptional(),
    videoFormat: z.string().meta({ description: 'The resolution of the video.' }).exactOptional(),
  }),
  response: UpdateFlowMediaStreamResponseSchema,
})

export const deleteV1FlowsFlowArnMediaStreamsMediaStreamNameHandler = defineHandler({
  param: z.object({ flowArn: z.string(), mediaStreamName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RemoveFlowMediaStreamResponseSchema,
})

export const putV1FlowsFlowArnOutputsOutputArnHandler = defineHandler({
  param: z.object({ flowArn: z.string(), outputArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    cidrAllowList: z
      .array(StringSchema)
      .meta({
        description:
          'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
      })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'The IP address where you want to send the output.' })
      .exactOptional(),
    encryption: z
      .object({
        Algorithm: z
          .intersection(
            AlgorithmSchema,
            z
              .any()
              .meta({
                description:
                  'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
              }),
          )
          .exactOptional(),
        ConstantInitializationVector: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        DeviceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        KeyType: z
          .intersection(
            KeyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
              }),
          )
          .exactOptional(),
        Region: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        ResourceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
              }),
          )
          .exactOptional(),
        SecretArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
              }),
          )
          .exactOptional(),
        Url: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about the encryption of the flow.' })
      .exactOptional(),
    maxLatency: z
      .int()
      .meta({
        description:
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
      })
      .exactOptional(),
    mediaStreamOutputConfigurations: z
      .array(MediaStreamOutputConfigurationRequestSchema)
      .meta({
        description:
          'The media streams that are associated with the output, and the parameters for those associations.',
      })
      .exactOptional(),
    minLatency: z
      .int()
      .meta({
        description:
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
      })
      .exactOptional(),
    port: z
      .int()
      .meta({ description: 'The port to use when content is distributed to this output.' })
      .exactOptional(),
    protocol: z
      .enum([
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
      ])
      .meta({ description: 'The protocol to use for the output.' })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({ description: 'The remote ID for the Zixi-pull stream.' })
      .exactOptional(),
    senderControlPort: z
      .int()
      .meta({
        description:
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
      })
      .exactOptional(),
    senderIpAddress: z
      .string()
      .meta({
        description:
          'The IP address that the flow communicates with to initiate connection with the sender.',
      })
      .exactOptional(),
    smoothingLatency: z
      .int()
      .meta({
        description: 'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
      })
      .exactOptional(),
    streamId: z
      .string()
      .meta({
        description:
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
      })
      .exactOptional(),
    vpcInterfaceAttachment: z
      .object({
        VpcInterfaceName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The name of the VPC interface to use for this resource.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The settings for attaching a VPC interface to an resource.' })
      .exactOptional(),
  }),
  response: UpdateFlowOutputResponseSchema,
})

export const deleteV1FlowsFlowArnOutputsOutputArnHandler = defineHandler({
  param: z.object({ flowArn: z.string(), outputArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RemoveFlowOutputResponseSchema,
})

export const putV1FlowsFlowArnSourceSourceArnHandler = defineHandler({
  param: z.object({ flowArn: z.string(), sourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    decryption: z
      .object({
        Algorithm: z
          .intersection(
            AlgorithmSchema,
            z
              .any()
              .meta({
                description:
                  'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
              }),
          )
          .exactOptional(),
        ConstantInitializationVector: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        DeviceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        KeyType: z
          .intersection(
            KeyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
              }),
          )
          .exactOptional(),
        Region: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        ResourceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
              }),
          )
          .exactOptional(),
        SecretArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
              }),
          )
          .exactOptional(),
        Url: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about the encryption of the flow.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
      })
      .exactOptional(),
    entitlementArn: z
      .string()
      .meta({
        description:
          "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
      })
      .exactOptional(),
    ingestPort: z
      .int()
      .meta({ description: 'The port that the flow will be listening on for incoming content.' })
      .exactOptional(),
    maxBitrate: z
      .int()
      .meta({
        description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
      })
      .exactOptional(),
    maxLatency: z
      .int()
      .meta({
        description:
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
      })
      .exactOptional(),
    maxSyncBuffer: z
      .int()
      .meta({
        description:
          'The size of the buffer (in milliseconds) to use to sync incoming source data.',
      })
      .exactOptional(),
    mediaStreamSourceConfigurations: z
      .array(MediaStreamSourceConfigurationRequestSchema)
      .meta({
        description:
          'The media streams that are associated with the source, and the parameters for those associations.',
      })
      .exactOptional(),
    minLatency: z
      .int()
      .meta({
        description:
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
      })
      .exactOptional(),
    protocol: z
      .enum([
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
      ])
      .meta({ description: 'The protocol that is used by the source.' })
      .exactOptional(),
    senderControlPort: z
      .int()
      .meta({
        description:
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
      })
      .exactOptional(),
    senderIpAddress: z
      .string()
      .meta({
        description:
          'The IP address that the flow communicates with to initiate connection with the sender.',
      })
      .exactOptional(),
    sourceListenerAddress: z
      .string()
      .meta({ description: 'Source IP or domain name for SRT-caller protocol.' })
      .exactOptional(),
    sourceListenerPort: z
      .int()
      .meta({ description: 'Source port for SRT-caller protocol.' })
      .exactOptional(),
    streamId: z
      .string()
      .meta({
        description:
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
      })
      .exactOptional(),
    vpcInterfaceName: z
      .string()
      .meta({ description: 'The name of the VPC interface to use for this source.' })
      .exactOptional(),
    whitelistCidr: z
      .string()
      .meta({
        description:
          'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      })
      .exactOptional(),
    gatewayBridgeSource: z
      .object({
        BridgeArn: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The ARN of the bridge feeding this flow.' }),
          )
          .exactOptional(),
        VpcInterfaceAttachment: z
          .intersection(
            VpcInterfaceAttachmentSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the VPC interface attachment to use for this bridge source.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'The source configuration for cloud flows receiving a stream from a bridge.',
      })
      .exactOptional(),
  }),
  response: UpdateFlowSourceResponseSchema,
})

export const deleteV1FlowsFlowArnSourceSourceArnHandler = defineHandler({
  param: z.object({ flowArn: z.string(), sourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RemoveFlowSourceResponseSchema,
})

export const deleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameHandler = defineHandler({
  param: z.object({ flowArn: z.string(), vpcInterfaceName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RemoveFlowVpcInterfaceResponseSchema,
})

export const putV1FlowsFlowArnEntitlementsEntitlementArnHandler = defineHandler({
  param: z.object({ entitlementArn: z.string(), flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .meta({
        description:
          'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
      })
      .exactOptional(),
    encryption: z
      .object({
        Algorithm: z
          .intersection(
            AlgorithmSchema,
            z
              .any()
              .meta({
                description:
                  'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
              }),
          )
          .exactOptional(),
        ConstantInitializationVector: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        DeviceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        KeyType: z
          .intersection(
            KeyTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
              }),
          )
          .exactOptional(),
        Region: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        ResourceId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
              }),
          )
          .exactOptional(),
        SecretArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
              }),
          )
          .exactOptional(),
        Url: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about the encryption of the flow.' })
      .exactOptional(),
    entitlementStatus: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
      })
      .exactOptional(),
    subscribers: z
      .array(StringSchema)
      .meta({
        description:
          'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
      })
      .exactOptional(),
  }),
  response: UpdateFlowEntitlementResponseSchema,
})

export const deleteV1FlowsFlowArnEntitlementsEntitlementArnHandler = defineHandler({
  param: z.object({ entitlementArn: z.string(), flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RevokeFlowEntitlementResponseSchema,
})

export const postV1FlowsStartFlowArnHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StartFlowResponseSchema,
})

export const postV1FlowsStopFlowArnHandler = defineHandler({
  param: z.object({ flowArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopFlowResponseSchema,
})

export const putV1BridgesBridgeArnStateHandler = defineHandler({
  param: z.object({ bridgeArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    desiredState: z.enum(['ACTIVE', 'STANDBY', 'DELETED']).meta({ description: '' }),
  }),
  response: UpdateBridgeStateResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
