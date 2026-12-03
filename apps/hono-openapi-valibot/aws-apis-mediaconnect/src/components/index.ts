import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const BridgeFlowOutputSchema = v.pipe(
  v.pipe(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the cloud flow.')),
      ]),
      FlowSourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flow source.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The name of the bridge's output.")),
      ]),
    }),
    v.description('The output of the bridge. A flow output is delivered to the AWS cloud.'),
  ),
  v.metadata({ ref: 'BridgeFlowOutput' }),
)

export type BridgeFlowOutput = v.InferOutput<typeof BridgeFlowOutputSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ProtocolSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Protocol' }),
)

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const BridgeNetworkOutputSchema = v.pipe(
  v.pipe(
    v.object({
      IpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network output IP Address.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The network output name.'))]),
      NetworkName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The network output's gateway network name.")),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The network output port.')),
      ]),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description('The network output protocol.')),
      ]),
      Ttl: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The network output TTL.'))]),
    }),
    v.description('The output of the bridge. A network output is delivered to your premises.'),
  ),
  v.metadata({ ref: 'BridgeNetworkOutput' }),
)

export type BridgeNetworkOutput = v.InferOutput<typeof BridgeNetworkOutputSchema>

export const BridgeOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowOutput: v.intersect([BridgeFlowOutputSchema, v.any()]),
        NetworkOutput: v.intersect([BridgeNetworkOutputSchema, v.any()]),
      }),
    ),
    v.description('The output of the bridge.'),
  ),
  v.metadata({ ref: 'BridgeOutput' }),
)

export type BridgeOutput = v.InferOutput<typeof BridgeOutputSchema>

export const ListOfBridgeOutputSchema = v.pipe(
  v.array(BridgeOutputSchema),
  v.metadata({ ref: '__listOfBridgeOutput' }),
)

export type ListOfBridgeOutput = v.InferOutput<typeof ListOfBridgeOutputSchema>

export const AddBridgeOutputsResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the bridge.')),
      ]),
      Outputs: v.intersect([
        ListOfBridgeOutputSchema,
        v.pipe(v.any(), v.description('The outputs that you added to this bridge.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddBridgeOutputsResponse' }),
)

export type AddBridgeOutputsResponse = v.InferOutput<typeof AddBridgeOutputsResponseSchema>

export const AddBridgeNetworkOutputRequestSchema = v.pipe(
  v.pipe(
    v.object({
      IpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network output IP Address.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The network output name. This name is used to reference the output and must be unique among outputs in this bridge.',
          ),
        ),
      ]),
      NetworkName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The network output's gateway network name.")),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The network output port.')),
      ]),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description('The network output protocol.')),
      ]),
      Ttl: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The network output TTL.'))]),
    }),
    v.description('Add a network output to an existing bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeNetworkOutputRequest' }),
)

export type AddBridgeNetworkOutputRequest = v.InferOutput<
  typeof AddBridgeNetworkOutputRequestSchema
>

export const AddBridgeOutputRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ NetworkOutput: v.intersect([AddBridgeNetworkOutputRequestSchema, v.any()]) }),
    ),
    v.description('Add an output to a bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeOutputRequest' }),
)

export type AddBridgeOutputRequest = v.InferOutput<typeof AddBridgeOutputRequestSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const VpcInterfaceAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VpcInterfaceName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the VPC interface to use for this resource.')),
        ]),
      }),
    ),
    v.description('The settings for attaching a VPC interface to an resource.'),
  ),
  v.metadata({ ref: 'VpcInterfaceAttachment' }),
)

export type VpcInterfaceAttachment = v.InferOutput<typeof VpcInterfaceAttachmentSchema>

export const BridgeFlowSourceSchema = v.pipe(
  v.pipe(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the cloud flow used as a source of this bridge.'),
        ),
      ]),
      FlowVpcInterfaceAttachment: v.optional(
        v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface attachment to use for this source.'),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the flow source.')),
      ]),
      OutputArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the output.')),
        ]),
      ),
    }),
    v.description(
      'The source of the bridge. A flow source originates in MediaConnect as an existing cloud flow.',
    ),
  ),
  v.metadata({ ref: 'BridgeFlowSource' }),
)

export type BridgeFlowSource = v.InferOutput<typeof BridgeFlowSourceSchema>

export const BridgeNetworkSourceSchema = v.pipe(
  v.pipe(
    v.object({
      MulticastIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network source multicast IP.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the network source.')),
      ]),
      NetworkName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The network source's gateway network name.")),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The network source port.')),
      ]),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description('The network source protocol.')),
      ]),
    }),
    v.description('The source of the bridge. A network source originates at your premises.'),
  ),
  v.metadata({ ref: 'BridgeNetworkSource' }),
)

export type BridgeNetworkSource = v.InferOutput<typeof BridgeNetworkSourceSchema>

export const BridgeSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowSource: v.intersect([BridgeFlowSourceSchema, v.any()]),
        NetworkSource: v.intersect([BridgeNetworkSourceSchema, v.any()]),
      }),
    ),
    v.description("The bridge's source."),
  ),
  v.metadata({ ref: 'BridgeSource' }),
)

export type BridgeSource = v.InferOutput<typeof BridgeSourceSchema>

export const ListOfBridgeSourceSchema = v.pipe(
  v.array(BridgeSourceSchema),
  v.metadata({ ref: '__listOfBridgeSource' }),
)

export type ListOfBridgeSource = v.InferOutput<typeof ListOfBridgeSourceSchema>

export const AddBridgeSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the bridge.')),
      ]),
      Sources: v.intersect([
        ListOfBridgeSourceSchema,
        v.pipe(v.any(), v.description('The sources that you added to this bridge.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddBridgeSourcesResponse' }),
)

export type AddBridgeSourcesResponse = v.InferOutput<typeof AddBridgeSourcesResponseSchema>

export const AddBridgeFlowSourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Number (ARN) of the cloud flow to use as a source of this bridge.',
          ),
        ),
      ]),
      FlowVpcInterfaceAttachment: v.optional(
        v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface attachment to use for this source.'),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the flow source. This name is used to reference the source and must be unique among sources in this bridge.',
          ),
        ),
      ]),
    }),
    v.description('Add a flow source to an existing bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeFlowSourceRequest' }),
)

export type AddBridgeFlowSourceRequest = v.InferOutput<typeof AddBridgeFlowSourceRequestSchema>

export const AddBridgeNetworkSourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MulticastIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network source multicast IP.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the network source. This name is used to reference the source and must be unique among sources in this bridge.',
          ),
        ),
      ]),
      NetworkName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The network source's gateway network name.")),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The network source port.')),
      ]),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description('The network source protocol.')),
      ]),
    }),
    v.description('Add a network source to an existing bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeNetworkSourceRequest' }),
)

export type AddBridgeNetworkSourceRequest = v.InferOutput<
  typeof AddBridgeNetworkSourceRequestSchema
>

export const AddBridgeSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowSource: v.intersect([AddBridgeFlowSourceRequestSchema, v.any()]),
        NetworkSource: v.intersect([AddBridgeNetworkSourceRequestSchema, v.any()]),
      }),
    ),
    v.description('Add a source to an existing bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeSourceRequest' }),
)

export type AddBridgeSourceRequest = v.InferOutput<typeof AddBridgeSourceRequestSchema>

export const ColorimetrySchema = v.pipe(
  v.picklist(['BT601', 'BT709', 'BT2020', 'BT2100', 'ST2065-1', 'ST2065-3', 'XYZ']),
  v.metadata({ ref: 'Colorimetry' }),
)

export type Colorimetry = v.InferOutput<typeof ColorimetrySchema>

export const RangeSchema = v.pipe(
  v.picklist(['NARROW', 'FULL', 'FULLPROTECT']),
  v.metadata({ ref: 'Range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const ScanModeSchema = v.pipe(
  v.picklist(['progressive', 'interlace', 'progressive-segmented-frame']),
  v.metadata({ ref: 'ScanMode' }),
)

export type ScanMode = v.InferOutput<typeof ScanModeSchema>

export const TcsSchema = v.pipe(
  v.picklist([
    'SDR',
    'PQ',
    'HLG',
    'LINEAR',
    'BT2100LINPQ',
    'BT2100LINHLG',
    'ST2065-1',
    'ST428-1',
    'DENSITY',
  ]),
  v.metadata({ ref: 'Tcs' }),
)

export type Tcs = v.InferOutput<typeof TcsSchema>

export const FmtpSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelOrder: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The format of the audio channel.')),
        ]),
        Colorimetry: v.intersect([
          ColorimetrySchema,
          v.pipe(
            v.any(),
            v.description('The format that is used for the representation of color.'),
          ),
        ]),
        ExactFramerate: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
            ),
          ),
        ]),
        Par: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The pixel aspect ratio (PAR) of the video.')),
        ]),
        Range: v.intersect([
          RangeSchema,
          v.pipe(v.any(), v.description('The encoding range of the video.')),
        ]),
        ScanMode: v.intersect([
          ScanModeSchema,
          v.pipe(
            v.any(),
            v.description('The type of compression that was used to smooth the video’s appearance'),
          ),
        ]),
        Tcs: v.intersect([
          TcsSchema,
          v.pipe(
            v.any(),
            v.description('The transfer characteristic system (TCS) that is used in the video.'),
          ),
        ]),
      }),
    ),
    v.description('FMTP'),
  ),
  v.metadata({ ref: 'Fmtp' }),
)

export type Fmtp = v.InferOutput<typeof FmtpSchema>

export const MediaStreamAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      Fmtp: v.intersect([
        FmtpSchema,
        v.pipe(v.any(), v.description('A set of parameters that define the media stream.')),
      ]),
      Lang: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The audio language, in a format that is recognized by the receiver.'),
          ),
        ]),
      ),
    }),
    v.description('Attributes that are related to the media stream.'),
  ),
  v.metadata({ ref: 'MediaStreamAttributes' }),
)

export type MediaStreamAttributes = v.InferOutput<typeof MediaStreamAttributesSchema>

export const MediaStreamTypeSchema = v.pipe(
  v.picklist(['video', 'audio', 'ancillary-data']),
  v.metadata({ ref: 'MediaStreamType' }),
)

export type MediaStreamType = v.InferOutput<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = v.pipe(
  v.pipe(
    v.object({
      Attributes: v.optional(
        v.intersect([
          MediaStreamAttributesSchema,
          v.pipe(v.any(), v.description('Attributes that are related to the media stream.')),
        ]),
      ),
      ClockRate: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The sample rate for the stream. This value is measured in Hz.'),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description that can help you quickly identify what your media stream is used for.',
            ),
          ),
        ]),
      ),
      Fmt: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format type number (sometimes referred to as RTP payload type) of the media stream. MediaConnect assigns this value to the media stream. For ST 2110 JPEG XS outputs, you need to provide this value to the receiver.',
          ),
        ),
      ]),
      MediaStreamId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('A unique identifier for the media stream.')),
      ]),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A name that helps you distinguish one media stream from another.'),
        ),
      ]),
      MediaStreamType: v.intersect([
        MediaStreamTypeSchema,
        v.pipe(v.any(), v.description('The type of media stream.')),
      ]),
      VideoFormat: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The resolution of the video.'))]),
      ),
    }),
    v.description(
      'A single track or stream of media that contains video, audio, or ancillary data. After you add a media stream to a flow, you can associate it with sources and outputs on that flow, as long as they use the CDI protocol or the ST 2110 JPEG XS protocol. Each source or output can consist of one or many media streams.',
    ),
  ),
  v.metadata({ ref: 'MediaStream' }),
)

export type MediaStream = v.InferOutput<typeof MediaStreamSchema>

export const ListOfMediaStreamSchema = v.pipe(
  v.array(MediaStreamSchema),
  v.metadata({ ref: '__listOfMediaStream' }),
)

export type ListOfMediaStream = v.InferOutput<typeof ListOfMediaStreamSchema>

export const AddFlowMediaStreamsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that you added media streams to.')),
      ]),
      MediaStreams: v.intersect([
        ListOfMediaStreamSchema,
        v.pipe(v.any(), v.description('The media streams that you added to the flow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddFlowMediaStreamsResponse' }),
)

export type AddFlowMediaStreamsResponse = v.InferOutput<typeof AddFlowMediaStreamsResponseSchema>

export const FmtpRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelOrder: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The format of the audio channel.')),
        ]),
        Colorimetry: v.intersect([
          ColorimetrySchema,
          v.pipe(
            v.any(),
            v.description('The format that is used for the representation of color.'),
          ),
        ]),
        ExactFramerate: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect uses 60/1 as the exactFramerate.',
            ),
          ),
        ]),
        Par: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The pixel aspect ratio (PAR) of the video.')),
        ]),
        Range: v.intersect([
          RangeSchema,
          v.pipe(v.any(), v.description('The encoding range of the video.')),
        ]),
        ScanMode: v.intersect([
          ScanModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of compression that was used to smooth the video’s appearance.',
            ),
          ),
        ]),
        Tcs: v.intersect([
          TcsSchema,
          v.pipe(
            v.any(),
            v.description('The transfer characteristic system (TCS) that is used in the video.'),
          ),
        ]),
      }),
    ),
    v.description('The settings that you want to use to define the media stream.'),
  ),
  v.metadata({ ref: 'FmtpRequest' }),
)

export type FmtpRequest = v.InferOutput<typeof FmtpRequestSchema>

export const MediaStreamAttributesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fmtp: v.intersect([
          FmtpRequestSchema,
          v.pipe(
            v.any(),
            v.description('The settings that you want to use to define the media stream.'),
          ),
        ]),
        Lang: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The audio language, in a format that is recognized by the receiver.'),
          ),
        ]),
      }),
    ),
    v.description('Attributes that are related to the media stream.'),
  ),
  v.metadata({ ref: 'MediaStreamAttributesRequest' }),
)

export type MediaStreamAttributesRequest = v.InferOutput<typeof MediaStreamAttributesRequestSchema>

export const AddMediaStreamRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Attributes: v.optional(
        v.intersect([
          MediaStreamAttributesRequestSchema,
          v.pipe(
            v.any(),
            v.description('The attributes that you want to assign to the new media stream.'),
          ),
        ]),
      ),
      ClockRate: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description that can help you quickly identify what your media stream is used for.',
            ),
          ),
        ]),
      ),
      MediaStreamId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('A unique identifier for the media stream.')),
      ]),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A name that helps you distinguish one media stream from another.'),
        ),
      ]),
      MediaStreamType: v.intersect([
        MediaStreamTypeSchema,
        v.pipe(v.any(), v.description('The type of media stream.')),
      ]),
      VideoFormat: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The resolution of the video.'))]),
      ),
    }),
    v.description('The media stream that you want to add to the flow.'),
  ),
  v.metadata({ ref: 'AddMediaStreamRequest' }),
)

export type AddMediaStreamRequest = v.InferOutput<typeof AddMediaStreamRequestSchema>

export const AlgorithmSchema = v.pipe(
  v.picklist(['aes128', 'aes192', 'aes256']),
  v.metadata({ ref: 'Algorithm' }),
)

export type Algorithm = v.InferOutput<typeof AlgorithmSchema>

export const KeyTypeSchema = v.pipe(
  v.picklist(['speke', 'static-key', 'srt-password']),
  v.metadata({ ref: 'KeyType' }),
)

export type KeyType = v.InferOutput<typeof KeyTypeSchema>

export const EncryptionSchema = v.pipe(
  v.pipe(
    v.object({
      Algorithm: v.optional(
        v.intersect([
          AlgorithmSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
        ]),
      ),
      ConstantInitializationVector: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
        ]),
      ),
      DeviceId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
      ),
      KeyType: v.optional(
        v.intersect([
          KeyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
        ]),
      ),
      Region: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
      ),
      ResourceId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
      ),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
          ),
        ),
      ]),
      SecretArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
        ]),
      ),
      Url: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information about the encryption of the flow.'),
  ),
  v.metadata({ ref: 'Encryption' }),
)

export type Encryption = v.InferOutput<typeof EncryptionSchema>

export const InterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the VPC interface.')),
      ]),
    }),
    v.description(
      'The VPC interface that is used for the media stream associated with the source or output.',
    ),
  ),
  v.metadata({ ref: 'Interface' }),
)

export type Interface = v.InferOutput<typeof InterfaceSchema>

export const DestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DestinationIp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address where contents of the media stream will be sent.'),
        ),
      ]),
      DestinationPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port to use when the content of the media stream is distributed to the output.',
          ),
        ),
      ]),
      Interface: v.intersect([
        InterfaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC interface that is used for the media stream associated with the output.',
          ),
        ),
      ]),
      OutboundIp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address that the receiver requires in order to establish a connection with the flow. This value is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the CDI or ST 2110 JPEG XS protocol.',
          ),
        ),
      ]),
    }),
    v.description('The transport parameters that are associated with an outbound media stream.'),
  ),
  v.metadata({ ref: 'DestinationConfiguration' }),
)

export type DestinationConfiguration = v.InferOutput<typeof DestinationConfigurationSchema>

export const ListOfDestinationConfigurationSchema = v.pipe(
  v.array(DestinationConfigurationSchema),
  v.metadata({ ref: '__listOfDestinationConfiguration' }),
)

export type ListOfDestinationConfiguration = v.InferOutput<
  typeof ListOfDestinationConfigurationSchema
>

export const EncodingNameSchema = v.pipe(
  v.picklist(['jxsv', 'raw', 'smpte291', 'pcm']),
  v.metadata({ ref: 'EncodingName' }),
)

export type EncodingName = v.InferOutput<typeof EncodingNameSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: '__double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const EncoderProfileSchema = v.pipe(
  v.picklist(['main', 'high']),
  v.metadata({ ref: 'EncoderProfile' }),
)

export type EncoderProfile = v.InferOutput<typeof EncoderProfileSchema>

export const EncodingParametersSchema = v.pipe(
  v.pipe(
    v.object({
      CompressionFactor: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
          ),
        ),
      ]),
      EncoderProfile: v.intersect([
        EncoderProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol.',
          ),
        ),
      ]),
    }),
    v.description(
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
    ),
  ),
  v.metadata({ ref: 'EncodingParameters' }),
)

export type EncodingParameters = v.InferOutput<typeof EncodingParametersSchema>

export const MediaStreamOutputConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DestinationConfigurations: v.optional(
        v.intersect([
          ListOfDestinationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transport parameters that are associated with each outbound media stream.',
            ),
          ),
        ]),
      ),
      EncodingName: v.intersect([
        EncodingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
          ),
        ),
      ]),
      EncodingParameters: v.optional(
        v.intersect([
          EncodingParametersSchema,
          v.pipe(v.any(), v.description('Encoding parameters')),
        ]),
      ),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the media stream.')),
      ]),
    }),
    v.description(
      'The media stream that is associated with the output, and the parameters for that association.',
    ),
  ),
  v.metadata({ ref: 'MediaStreamOutputConfiguration' }),
)

export type MediaStreamOutputConfiguration = v.InferOutput<
  typeof MediaStreamOutputConfigurationSchema
>

export const ListOfMediaStreamOutputConfigurationSchema = v.pipe(
  v.array(MediaStreamOutputConfigurationSchema),
  v.metadata({ ref: '__listOfMediaStreamOutputConfiguration' }),
)

export type ListOfMediaStreamOutputConfiguration = v.InferOutput<
  typeof ListOfMediaStreamOutputConfigurationSchema
>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const TransportSchema = v.pipe(
  v.pipe(
    v.object({
      CidrAllowList: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ]),
      ),
      MaxBitrate: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.'),
          ),
        ]),
      ),
      MaxLatency: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ]),
      ),
      MaxSyncBuffer: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
        ]),
      ),
      MinLatency: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ]),
      ),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description('The protocol that is used by the source or output.')),
      ]),
      RemoteId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The remote ID for the Zixi-pull stream.')),
        ]),
      ),
      SenderControlPort: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ]),
      ),
      SenderIpAddress: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ]),
      ),
      SmoothingLatency: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
        ]),
      ),
      SourceListenerAddress: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Source IP or domain name for SRT-caller protocol.')),
        ]),
      ),
      SourceListenerPort: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Source port for SRT-caller protocol.')),
        ]),
      ),
      StreamId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Attributes related to the transport stream that are used in a source or output.',
    ),
  ),
  v.metadata({ ref: 'Transport' }),
)

export type Transport = v.InferOutput<typeof TransportSchema>

export const ListOfIntegerSchema = v.pipe(
  v.array(IntegerSchema),
  v.metadata({ ref: '__listOf__integer' }),
)

export type ListOfInteger = v.InferOutput<typeof ListOfIntegerSchema>

export const OutputSchema = v.pipe(
  v.pipe(
    v.object({
      DataTransferSubscriberFeePercent: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('A description of the output.'))]),
      ),
      Destination: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The address where you want to send the output.')),
        ]),
      ),
      Encryption: v.optional(
        v.intersect([
          EncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
        ]),
      ),
      EntitlementArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ARN of the entitlement on the originator''s flow. This value is relevant only on entitled flows.",
            ),
          ),
        ]),
      ),
      ListenerAddress: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the receiver requires in order to establish a connection with the flow. For public networking, the ListenerAddress is represented by the elastic IP address of the flow. For private networking, the ListenerAddress is represented by the elastic network interface IP address of the VPC. This field applies only to outputs that use the Zixi pull or SRT listener protocol.',
            ),
          ),
        ]),
      ),
      MediaLiveInputArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The input ARN of the AWS Elemental MediaLive channel. This parameter is relevant only for outputs that were added by creating a MediaLive input.',
            ),
          ),
        ]),
      ),
      MediaStreamOutputConfigurations: v.optional(
        v.intersect([
          ListOfMediaStreamOutputConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for each media stream that is associated with the output.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the output. This value must be unique within the current flow.',
          ),
        ),
      ]),
      OutputArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the output.')),
      ]),
      Port: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The port to use when content is distributed to this output.'),
          ),
        ]),
      ),
      Transport: v.optional(
        v.intersect([
          TransportSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes related to the transport stream that are used in the output.',
            ),
          ),
        ]),
      ),
      VpcInterfaceAttachment: v.optional(
        v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface attachment to use for this output.'),
          ),
        ]),
      ),
      BridgeArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the bridge that added this output.')),
        ]),
      ),
      BridgePorts: v.optional(
        v.intersect([
          ListOfIntegerSchema,
          v.pipe(v.any(), v.description('The bridge output ports currently in use.')),
        ]),
      ),
    }),
    v.description('The settings for an output.'),
  ),
  v.metadata({ ref: 'Output' }),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const ListOfOutputSchema = v.pipe(
  v.array(OutputSchema),
  v.metadata({ ref: '__listOfOutput' }),
)

export type ListOfOutput = v.InferOutput<typeof ListOfOutputSchema>

export const AddFlowOutputsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that these outputs were added to.')),
      ]),
      Outputs: v.intersect([
        ListOfOutputSchema,
        v.pipe(v.any(), v.description('The details of the newly added outputs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddFlowOutputsResponse' }),
)

export type AddFlowOutputsResponse = v.InferOutput<typeof AddFlowOutputsResponseSchema>

export const InterfaceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the VPC interface.')),
      ]),
    }),
    v.description(
      'The VPC interface that you want to designate where the media stream is coming from or going to.',
    ),
  ),
  v.metadata({ ref: 'InterfaceRequest' }),
)

export type InterfaceRequest = v.InferOutput<typeof InterfaceRequestSchema>

export const DestinationConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DestinationIp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address where you want MediaConnect to send contents of the media stream.',
          ),
        ),
      ]),
      DestinationPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that you want MediaConnect to use when it distributes the media stream to the output.',
          ),
        ),
      ]),
      Interface: v.intersect([
        InterfaceRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC interface that you want to use for the media stream associated with the output.',
          ),
        ),
      ]),
    }),
    v.description(
      'The transport parameters that you want to associate with an outbound media stream.',
    ),
  ),
  v.metadata({ ref: 'DestinationConfigurationRequest' }),
)

export type DestinationConfigurationRequest = v.InferOutput<
  typeof DestinationConfigurationRequestSchema
>

export const ListOfDestinationConfigurationRequestSchema = v.pipe(
  v.array(DestinationConfigurationRequestSchema),
  v.metadata({ ref: '__listOfDestinationConfigurationRequest' }),
)

export type ListOfDestinationConfigurationRequest = v.InferOutput<
  typeof ListOfDestinationConfigurationRequestSchema
>

export const EncodingParametersRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CompressionFactor: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that is used to calculate compression for an output. The bitrate of the output is calculated as follows: Output bitrate = (1 / compressionFactor) * (source bitrate) This property only applies to outputs that use the ST 2110 JPEG XS protocol, with a flow source that uses the CDI protocol. Valid values are floating point numbers in the range of 3.0 to 10.0, inclusive.',
          ),
        ),
      ]),
      EncoderProfile: v.intersect([
        EncoderProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            'A setting on the encoder that drives compression settings. This property only applies to video media streams associated with outputs that use the ST 2110 JPEG XS protocol, if at least one source on the flow uses the CDI protocol.',
          ),
        ),
      ]),
    }),
    v.description(
      'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
    ),
  ),
  v.metadata({ ref: 'EncodingParametersRequest' }),
)

export type EncodingParametersRequest = v.InferOutput<typeof EncodingParametersRequestSchema>

export const MediaStreamOutputConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DestinationConfigurations: v.optional(
        v.intersect([
          ListOfDestinationConfigurationRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transport parameters that you want to associate with the media stream.',
            ),
          ),
        ]),
      ),
      EncodingName: v.intersect([
        EncodingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format that will be used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
          ),
        ),
      ]),
      EncodingParameters: v.optional(
        v.intersect([
          EncodingParametersRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'A collection of parameters that determine how MediaConnect will convert the content. These fields only apply to outputs on flows that have a CDI source.',
            ),
          ),
        ]),
      ),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the media stream that is associated with the output.'),
        ),
      ]),
    }),
    v.description(
      'The media stream that you want to associate with the output, and the parameters for that association.',
    ),
  ),
  v.metadata({ ref: 'MediaStreamOutputConfigurationRequest' }),
)

export type MediaStreamOutputConfigurationRequest = v.InferOutput<
  typeof MediaStreamOutputConfigurationRequestSchema
>

export const ListOfMediaStreamOutputConfigurationRequestSchema = v.pipe(
  v.array(MediaStreamOutputConfigurationRequestSchema),
  v.metadata({ ref: '__listOfMediaStreamOutputConfigurationRequest' }),
)

export type ListOfMediaStreamOutputConfigurationRequest = v.InferOutput<
  typeof ListOfMediaStreamOutputConfigurationRequestSchema
>

export const AddOutputRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CidrAllowList: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
            ),
          ),
        ]),
      ),
      Destination: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The IP address from which video will be sent to output destinations.'),
          ),
        ]),
      ),
      Encryption: v.optional(
        v.intersect([
          EncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
            ),
          ),
        ]),
      ),
      MaxLatency: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ]),
      ),
      MediaStreamOutputConfigurations: v.optional(
        v.intersect([
          ListOfMediaStreamOutputConfigurationRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that are associated with the output, and the parameters for those associations.',
            ),
          ),
        ]),
      ),
      MinLatency: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ]),
      ),
      Name: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the output. This value must be unique within the current flow.',
            ),
          ),
        ]),
      ),
      Port: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The port to use when content is distributed to this output.'),
          ),
        ]),
      ),
      Protocol: v.intersect([
        ProtocolSchema,
        v.pipe(v.any(), v.description('The protocol to use for the output.')),
      ]),
      RemoteId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The remote ID for the Zixi-pull output stream.')),
        ]),
      ),
      SenderControlPort: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ]),
      ),
      SmoothingLatency: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
        ]),
      ),
      StreamId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ]),
      ),
      VpcInterfaceAttachment: v.optional(
        v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface attachment to use for this output.'),
          ),
        ]),
      ),
    }),
    v.description('The output that you want to add to this flow.'),
  ),
  v.metadata({ ref: 'AddOutputRequest' }),
)

export type AddOutputRequest = v.InferOutput<typeof AddOutputRequestSchema>

export const AddFlowOutputs420ExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AddFlowOutputs420Exception' }),
)

export type AddFlowOutputs420Exception = v.InferOutput<typeof AddFlowOutputs420ExceptionSchema>

export const InputConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      InputIp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address that the flow listens on for incoming content for a media stream.',
          ),
        ),
      ]),
      InputPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The port that the flow listens on for an incoming media stream.'),
        ),
      ]),
      Interface: v.intersect([
        InterfaceSchema,
        v.pipe(v.any(), v.description('The VPC interface where the media stream comes in from.')),
      ]),
    }),
    v.description('The transport parameters that are associated with an incoming media stream.'),
  ),
  v.metadata({ ref: 'InputConfiguration' }),
)

export type InputConfiguration = v.InferOutput<typeof InputConfigurationSchema>

export const ListOfInputConfigurationSchema = v.pipe(
  v.array(InputConfigurationSchema),
  v.metadata({ ref: '__listOfInputConfiguration' }),
)

export type ListOfInputConfiguration = v.InferOutput<typeof ListOfInputConfigurationSchema>

export const MediaStreamSourceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      EncodingName: v.intersect([
        EncodingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format that was used to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
          ),
        ),
      ]),
      InputConfigurations: v.optional(
        v.intersect([
          ListOfInputConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transport parameters that are associated with an incoming media stream.',
            ),
          ),
        ]),
      ),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the media stream.')),
      ]),
    }),
    v.description(
      'The media stream that is associated with the source, and the parameters for that association.',
    ),
  ),
  v.metadata({ ref: 'MediaStreamSourceConfiguration' }),
)

export type MediaStreamSourceConfiguration = v.InferOutput<
  typeof MediaStreamSourceConfigurationSchema
>

export const ListOfMediaStreamSourceConfigurationSchema = v.pipe(
  v.array(MediaStreamSourceConfigurationSchema),
  v.metadata({ ref: '__listOfMediaStreamSourceConfiguration' }),
)

export type ListOfMediaStreamSourceConfiguration = v.InferOutput<
  typeof ListOfMediaStreamSourceConfigurationSchema
>

export const GatewayBridgeSourceSchema = v.pipe(
  v.pipe(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the bridge feeding this flow.')),
      ]),
      VpcInterfaceAttachment: v.optional(
        v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the VPC interface attachment to use for this bridge source.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The source configuration for cloud flows receiving a stream from a bridge.'),
  ),
  v.metadata({ ref: 'GatewayBridgeSource' }),
)

export type GatewayBridgeSource = v.InferOutput<typeof GatewayBridgeSourceSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.object({
      DataTransferSubscriberFeePercent: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
            ),
          ),
        ]),
      ),
      Decryption: v.optional(
        v.intersect([
          EncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of encryption that is used on the content ingested from this source.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
        ]),
      ),
      EntitlementArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ARN of the entitlement that allows you to subscribe to content that comes from another AWS account. The entitlement is set by the content originator and the ARN is generated as part of the originator's flow.",
            ),
          ),
        ]),
      ),
      IngestIp: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the flow will be listening on for incoming content.',
            ),
          ),
        ]),
      ),
      IngestPort: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The port that the flow will be listening on for incoming content.'),
          ),
        ]),
      ),
      MediaStreamSourceConfigurations: v.optional(
        v.intersect([
          ListOfMediaStreamSourceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the source.'))]),
      SenderControlPort: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ]),
      ),
      SenderIpAddress: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ]),
      ),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the source.')),
      ]),
      Transport: v.optional(
        v.intersect([
          TransportSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes related to the transport stream that are used in the source.',
            ),
          ),
        ]),
      ),
      VpcInterfaceName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface that is used for this source.'),
          ),
        ]),
      ),
      WhitelistCidr: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ]),
      ),
      GatewayBridgeSource: v.optional(
        v.intersect([
          GatewayBridgeSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The settings for the source of the flow.'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const ListOfSourceSchema = v.pipe(
  v.array(SourceSchema),
  v.metadata({ ref: '__listOfSource' }),
)

export type ListOfSource = v.InferOutput<typeof ListOfSourceSchema>

export const AddFlowSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that these sources were added to.')),
      ]),
      Sources: v.intersect([
        ListOfSourceSchema,
        v.pipe(v.any(), v.description('The details of the newly added sources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddFlowSourcesResponse' }),
)

export type AddFlowSourcesResponse = v.InferOutput<typeof AddFlowSourcesResponseSchema>

export const InputConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      InputPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that you want the flow to listen on for an incoming media stream.',
          ),
        ),
      ]),
      Interface: v.intersect([
        InterfaceRequestSchema,
        v.pipe(
          v.any(),
          v.description('The VPC interface that you want to use for the incoming media stream.'),
        ),
      ]),
    }),
    v.description(
      'The transport parameters that you want to associate with an incoming media stream.',
    ),
  ),
  v.metadata({ ref: 'InputConfigurationRequest' }),
)

export type InputConfigurationRequest = v.InferOutput<typeof InputConfigurationRequestSchema>

export const ListOfInputConfigurationRequestSchema = v.pipe(
  v.array(InputConfigurationRequestSchema),
  v.metadata({ ref: '__listOfInputConfigurationRequest' }),
)

export type ListOfInputConfigurationRequest = v.InferOutput<
  typeof ListOfInputConfigurationRequestSchema
>

export const MediaStreamSourceConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      EncodingName: v.intersect([
        EncodingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format you want to use to encode the data. For ancillary data streams, set the encoding name to smpte291. For audio streams, set the encoding name to pcm. For video, 2110 streams, set the encoding name to raw. For video, JPEG XS streams, set the encoding name to jxsv.',
          ),
        ),
      ]),
      InputConfigurations: v.optional(
        v.intersect([
          ListOfInputConfigurationRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transport parameters that you want to associate with the media stream.',
            ),
          ),
        ]),
      ),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the media stream.')),
      ]),
    }),
    v.description('The definition of a media stream that you want to associate with the source.'),
  ),
  v.metadata({ ref: 'MediaStreamSourceConfigurationRequest' }),
)

export type MediaStreamSourceConfigurationRequest = v.InferOutput<
  typeof MediaStreamSourceConfigurationRequestSchema
>

export const ListOfMediaStreamSourceConfigurationRequestSchema = v.pipe(
  v.array(MediaStreamSourceConfigurationRequestSchema),
  v.metadata({ ref: '__listOfMediaStreamSourceConfigurationRequest' }),
)

export type ListOfMediaStreamSourceConfigurationRequest = v.InferOutput<
  typeof ListOfMediaStreamSourceConfigurationRequestSchema
>

export const SetGatewayBridgeSourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the bridge feeding this flow.')),
      ]),
      VpcInterfaceAttachment: v.optional(
        v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the VPC interface attachment to use for this bridge source.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The source configuration for cloud flows receiving a stream from a bridge.'),
  ),
  v.metadata({ ref: 'SetGatewayBridgeSourceRequest' }),
)

export type SetGatewayBridgeSourceRequest = v.InferOutput<
  typeof SetGatewayBridgeSourceRequestSchema
>

export const SetSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Decryption: v.intersect([
          EncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
            ),
          ),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
        ]),
        EntitlementArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
            ),
          ),
        ]),
        IngestPort: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The port that the flow will be listening on for incoming content.'),
          ),
        ]),
        MaxBitrate: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.'),
          ),
        ]),
        MaxLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ]),
        MaxSyncBuffer: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
        ]),
        MediaStreamSourceConfigurations: v.intersect([
          ListOfMediaStreamSourceConfigurationRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
        ]),
        MinLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the source.')),
        ]),
        Protocol: v.intersect([
          ProtocolSchema,
          v.pipe(v.any(), v.description('The protocol that is used by the source.')),
        ]),
        SenderControlPort: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ]),
        SenderIpAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ]),
        SourceListenerAddress: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Source IP or domain name for SRT-caller protocol.')),
        ]),
        SourceListenerPort: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Source port for SRT-caller protocol.')),
        ]),
        StreamId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ]),
        VpcInterfaceName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the VPC interface to use for this source.')),
        ]),
        WhitelistCidr: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ]),
        GatewayBridgeSource: v.intersect([
          SetGatewayBridgeSourceRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The settings for the source of the flow.'),
  ),
  v.metadata({ ref: 'SetSourceRequest' }),
)

export type SetSourceRequest = v.InferOutput<typeof SetSourceRequestSchema>

export const NetworkInterfaceTypeSchema = v.pipe(
  v.picklist(['ena', 'efa']),
  v.metadata({ ref: 'NetworkInterfaceType' }),
)

export type NetworkInterfaceType = v.InferOutput<typeof NetworkInterfaceTypeSchema>

export const VpcInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Immutable and has to be a unique against other VpcInterfaces in this Flow.',
          ),
        ),
      ]),
      NetworkInterfaceIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "IDs of the network interfaces created in customer's account by MediaConnect.",
          ),
        ),
      ]),
      NetworkInterfaceType: v.intersect([
        NetworkInterfaceTypeSchema,
        v.pipe(v.any(), v.description('The type of network interface.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("Role Arn MediaConnect can assumes to create ENIs in customer's account"),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('Security Group IDs to be used on ENI.')),
      ]),
      SubnetId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Subnet must be in the AZ of the Flow')),
      ]),
    }),
    v.description('The settings for a VPC Source.'),
  ),
  v.metadata({ ref: 'VpcInterface' }),
)

export type VpcInterface = v.InferOutput<typeof VpcInterfaceSchema>

export const ListOfVpcInterfaceSchema = v.pipe(
  v.array(VpcInterfaceSchema),
  v.metadata({ ref: '__listOfVpcInterface' }),
)

export type ListOfVpcInterface = v.InferOutput<typeof ListOfVpcInterfaceSchema>

export const AddFlowVpcInterfacesResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the flow that these VPC interfaces were added to.'),
        ),
      ]),
      VpcInterfaces: v.intersect([
        ListOfVpcInterfaceSchema,
        v.pipe(v.any(), v.description('The details of the newly added VPC interfaces.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddFlowVpcInterfacesResponse' }),
)

export type AddFlowVpcInterfacesResponse = v.InferOutput<typeof AddFlowVpcInterfacesResponseSchema>

export const VpcInterfaceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the VPC Interface. This value must be unique within the current flow.',
          ),
        ),
      ]),
      NetworkInterfaceType: v.optional(
        v.intersect([
          NetworkInterfaceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of network interface. If this value is not included in the request, MediaConnect uses ENA as the networkInterfaceType.',
            ),
          ),
        ]),
      ),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("Role Arn MediaConnect can assumes to create ENIs in customer's account"),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('Security Group IDs to be used on ENI.')),
      ]),
      SubnetId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Subnet must be in the AZ of the Flow')),
      ]),
    }),
    v.description('Desired VPC Interface for a Flow'),
  ),
  v.metadata({ ref: 'VpcInterfaceRequest' }),
)

export type VpcInterfaceRequest = v.InferOutput<typeof VpcInterfaceRequestSchema>

export const MessageDetailSchema = v.pipe(
  v.object({
    Code: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
    Message: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The specific error message that MediaConnect returns to help you understand the reason that the request did not succeed.',
        ),
      ),
    ]),
    ResourceName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the resource.'))]),
    ),
  }),
  v.metadata({ ref: 'MessageDetail' }),
)

export type MessageDetail = v.InferOutput<typeof MessageDetailSchema>

export const ListOfMessageDetailSchema = v.pipe(
  v.array(MessageDetailSchema),
  v.metadata({ ref: '__listOfMessageDetail' }),
)

export type ListOfMessageDetail = v.InferOutput<typeof ListOfMessageDetailSchema>

export const BridgeStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BridgeState' }),
)

export type BridgeState = v.InferOutput<typeof BridgeStateSchema>

export const EgressGatewayBridgeSchema = v.pipe(
  v.object({
    InstanceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the instance running this bridge.')),
      ]),
    ),
    MaxBitrate: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum expected bitrate (in bps) of the egress bridge.')),
    ]),
  }),
  v.metadata({ ref: 'EgressGatewayBridge' }),
)

export type EgressGatewayBridge = v.InferOutput<typeof EgressGatewayBridgeSchema>

export const IngressGatewayBridgeSchema = v.pipe(
  v.object({
    InstanceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the instance running this bridge.')),
      ]),
    ),
    MaxBitrate: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum expected bitrate (in bps) of the ingress bridge.'),
      ),
    ]),
    MaxOutputs: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of outputs on the ingress bridge.')),
    ]),
  }),
  v.metadata({ ref: 'IngressGatewayBridge' }),
)

export type IngressGatewayBridge = v.InferOutput<typeof IngressGatewayBridgeSchema>

export const FailoverModeSchema = v.pipe(
  v.picklist(['MERGE', 'FAILOVER']),
  v.metadata({ ref: 'FailoverMode' }),
)

export type FailoverMode = v.InferOutput<typeof FailoverModeSchema>

export const SourcePrioritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrimarySource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the source you choose as the primary source for this flow.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
    ),
  ),
  v.metadata({ ref: 'SourcePriority' }),
)

export type SourcePriority = v.InferOutput<typeof SourcePrioritySchema>

export const StateSchema = v.pipe(v.picklist(['ENABLED', 'DISABLED']), v.metadata({ ref: 'State' }))

export type State = v.InferOutput<typeof StateSchema>

export const FailoverConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailoverMode: v.intersect([
          FailoverModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
        ]),
        RecoveryWindow: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Search window time to look for dash-7 packets')),
        ]),
        SourcePriority: v.intersect([
          SourcePrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
        ]),
        State: v.intersect([StateSchema, v.any()]),
      }),
    ),
    v.description('The settings for source failover.'),
  ),
  v.metadata({ ref: 'FailoverConfig' }),
)

export type FailoverConfig = v.InferOutput<typeof FailoverConfigSchema>

export const BridgeSchema = v.pipe(
  v.pipe(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the bridge.')),
      ]),
      BridgeMessages: v.optional(v.intersect([ListOfMessageDetailSchema, v.any()])),
      BridgeState: v.intersect([BridgeStateSchema, v.any()]),
      EgressGatewayBridge: v.optional(v.intersect([EgressGatewayBridgeSchema, v.any()])),
      IngressGatewayBridge: v.optional(v.intersect([IngressGatewayBridgeSchema, v.any()])),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the bridge.'))]),
      Outputs: v.optional(
        v.intersect([
          ListOfBridgeOutputSchema,
          v.pipe(v.any(), v.description('The outputs on this bridge.')),
        ]),
      ),
      PlacementArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The placement Amazon Resource Number (ARN) of the bridge.')),
      ]),
      SourceFailoverConfig: v.optional(v.intersect([FailoverConfigSchema, v.any()])),
      Sources: v.optional(
        v.intersect([
          ListOfBridgeSourceSchema,
          v.pipe(v.any(), v.description('The sources on this bridge.')),
        ]),
      ),
    }),
    v.description(
      "A Bridge is the connection between your datacenter's Instances and the AWS cloud. A bridge can be used to send video from the AWS cloud to your datacenter or from your datacenter to the AWS cloud.",
    ),
  ),
  v.metadata({ ref: 'Bridge' }),
)

export type Bridge = v.InferOutput<typeof BridgeSchema>

export const CreateBridgeResponseSchema = v.pipe(
  v.partial(v.object({ Bridge: v.intersect([BridgeSchema, v.any()]) })),
  v.metadata({ ref: 'CreateBridgeResponse' }),
)

export type CreateBridgeResponse = v.InferOutput<typeof CreateBridgeResponseSchema>

export const CreateBridge420ExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CreateBridge420Exception' }),
)

export type CreateBridge420Exception = v.InferOutput<typeof CreateBridge420ExceptionSchema>

export const EntitlementStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'EntitlementStatus' }),
)

export type EntitlementStatus = v.InferOutput<typeof EntitlementStatusSchema>

export const EntitlementSchema = v.pipe(
  v.pipe(
    v.object({
      DataTransferSubscriberFeePercent: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the entitlement.')),
        ]),
      ),
      Encryption: v.optional(
        v.intersect([
          EncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of encryption that will be used on the output that is associated with this entitlement.',
            ),
          ),
        ]),
      ),
      EntitlementArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the entitlement.')),
      ]),
      EntitlementStatus: v.optional(
        v.intersect([
          EntitlementStatusSchema,
          v.pipe(v.any(), v.description('An indication of whether the entitlement is enabled.')),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the entitlement.')),
      ]),
      Subscribers: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
          ),
        ),
      ]),
    }),
    v.description('The settings for a flow entitlement.'),
  ),
  v.metadata({ ref: 'Entitlement' }),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const ListOfEntitlementSchema = v.pipe(
  v.array(EntitlementSchema),
  v.metadata({ ref: '__listOfEntitlement' }),
)

export type ListOfEntitlement = v.InferOutput<typeof ListOfEntitlementSchema>

export const StatusSchema = v.pipe(
  v.picklist(['STANDBY', 'ACTIVE', 'UPDATING', 'DELETING', 'STARTING', 'STOPPING', 'ERROR']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const MaintenanceDaySchema = v.pipe(
  v.picklist(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
  v.metadata({ ref: 'MaintenanceDay' }),
)

export type MaintenanceDay = v.InferOutput<typeof MaintenanceDaySchema>

export const MaintenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaintenanceDay: v.intersect([
          MaintenanceDaySchema,
          v.pipe(
            v.any(),
            v.description(
              'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
            ),
          ),
        ]),
        MaintenanceDeadline: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Maintenance has to be performed before this deadline in ISO UTC format. Example: 2021-01-30T08:30:00Z.',
            ),
          ),
        ]),
        MaintenanceScheduledDate: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
            ),
          ),
        ]),
        MaintenanceStartHour: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The maintenance setting of a flow'),
  ),
  v.metadata({ ref: 'Maintenance' }),
)

export type Maintenance = v.InferOutput<typeof MaintenanceSchema>

export const FlowSchema = v.pipe(
  v.pipe(
    v.object({
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS.',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of the flow. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
        ]),
      ),
      EgressIp: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The IP address from which video will be sent to output destinations.'),
          ),
        ]),
      ),
      Entitlements: v.intersect([
        ListOfEntitlementSchema,
        v.pipe(v.any(), v.description('The entitlements in this flow.')),
      ]),
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow.')),
      ]),
      MediaStreams: v.optional(
        v.intersect([
          ListOfMediaStreamSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that are associated with the flow. After you associate a media stream with a source, you can also associate it with outputs on the flow.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the flow.'))]),
      Outputs: v.intersect([
        ListOfOutputSchema,
        v.pipe(v.any(), v.description('The outputs in this flow.')),
      ]),
      Source: v.intersect([SourceSchema, v.any()]),
      SourceFailoverConfig: v.optional(v.intersect([FailoverConfigSchema, v.any()])),
      Sources: v.optional(v.intersect([ListOfSourceSchema, v.any()])),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The current status of the flow.')),
      ]),
      VpcInterfaces: v.optional(
        v.intersect([
          ListOfVpcInterfaceSchema,
          v.pipe(v.any(), v.description('The VPC Interfaces for this flow.')),
        ]),
      ),
      Maintenance: v.optional(v.intersect([MaintenanceSchema, v.any()])),
    }),
    v.description('The settings for a flow, including its source, outputs, and entitlements.'),
  ),
  v.metadata({ ref: 'Flow' }),
)

export type Flow = v.InferOutput<typeof FlowSchema>

export const CreateFlowResponseSchema = v.pipe(
  v.partial(v.object({ Flow: v.intersect([FlowSchema, v.any()]) })),
  v.metadata({ ref: 'CreateFlowResponse' }),
)

export type CreateFlowResponse = v.InferOutput<typeof CreateFlowResponseSchema>

export const GrantEntitlementRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DataTransferSubscriberFeePercent: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
            ),
          ),
        ]),
      ),
      Encryption: v.optional(
        v.intersect([
          EncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of encryption that will be used on the output that is associated with this entitlement. Allowable encryption types: static-key, speke.',
            ),
          ),
        ]),
      ),
      EntitlementStatus: v.optional(
        v.intersect([
          EntitlementStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'An indication of whether the new entitlement should be enabled or disabled as soon as it is created. If you don’t specify the entitlementStatus field in your request, MediaConnect sets it to ENABLED.',
            ),
          ),
        ]),
      ),
      Name: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the entitlement. This value must be unique within the current flow.',
            ),
          ),
        ]),
      ),
      Subscribers: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flows using your content as the source.',
          ),
        ),
      ]),
    }),
    v.description('The entitlements that you want to grant on a flow.'),
  ),
  v.metadata({ ref: 'GrantEntitlementRequest' }),
)

export type GrantEntitlementRequest = v.InferOutput<typeof GrantEntitlementRequestSchema>

export const CreateFlow420ExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CreateFlow420Exception' }),
)

export type CreateFlow420Exception = v.InferOutput<typeof CreateFlow420ExceptionSchema>

export const GatewayStateSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'ERROR', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'GatewayState' }),
)

export type GatewayState = v.InferOutput<typeof GatewayStateSchema>

export const GatewayNetworkSchema = v.pipe(
  v.pipe(
    v.object({
      CidrBlock: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique IP address range to use for this network. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the network. This name is used to reference the network and must be unique among networks in this gateway.',
          ),
        ),
      ]),
    }),
    v.description('The network settings for a gateway.'),
  ),
  v.metadata({ ref: 'GatewayNetwork' }),
)

export type GatewayNetwork = v.InferOutput<typeof GatewayNetworkSchema>

export const ListOfGatewayNetworkSchema = v.pipe(
  v.array(GatewayNetworkSchema),
  v.metadata({ ref: '__listOfGatewayNetwork' }),
)

export type ListOfGatewayNetwork = v.InferOutput<typeof ListOfGatewayNetworkSchema>

export const GatewaySchema = v.pipe(
  v.pipe(
    v.object({
      EgressCidrBlocks: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The range of IP addresses that contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        ),
      ]),
      GatewayArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the gateway.')),
      ]),
      GatewayMessages: v.optional(v.intersect([ListOfMessageDetailSchema, v.any()])),
      GatewayState: v.optional(
        v.intersect([
          GatewayStateSchema,
          v.pipe(v.any(), v.description('The current status of the gateway.')),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the gateway. This name can not be modified after the gateway is created.',
          ),
        ),
      ]),
      Networks: v.intersect([
        ListOfGatewayNetworkSchema,
        v.pipe(v.any(), v.description('The list of networks in the gateway.')),
      ]),
    }),
    v.description('The settings for a gateway, including its networks.'),
  ),
  v.metadata({ ref: 'Gateway' }),
)

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const CreateGatewayResponseSchema = v.pipe(
  v.partial(v.object({ Gateway: v.intersect([GatewaySchema, v.any()]) })),
  v.metadata({ ref: 'CreateGatewayResponse' }),
)

export type CreateGatewayResponse = v.InferOutput<typeof CreateGatewayResponseSchema>

export const CreateGateway420ExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CreateGateway420Exception' }),
)

export type CreateGateway420Exception = v.InferOutput<typeof CreateGateway420ExceptionSchema>

export const DeleteBridgeResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the deleted bridge.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBridgeResponse' }),
)

export type DeleteBridgeResponse = v.InferOutput<typeof DeleteBridgeResponseSchema>

export const DeleteFlowResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that was deleted.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the flow when the DeleteFlow process begins.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteFlowResponse' }),
)

export type DeleteFlowResponse = v.InferOutput<typeof DeleteFlowResponseSchema>

export const DeleteGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      GatewayArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the gateway that was deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteGatewayResponse' }),
)

export type DeleteGatewayResponse = v.InferOutput<typeof DeleteGatewayResponseSchema>

export const InstanceStateSchema = v.pipe(
  v.picklist([
    'REGISTERING',
    'ACTIVE',
    'DEREGISTERING',
    'DEREGISTERED',
    'REGISTRATION_ERROR',
    'DEREGISTRATION_ERROR',
  ]),
  v.metadata({ ref: 'InstanceState' }),
)

export type InstanceState = v.InferOutput<typeof InstanceStateSchema>

export const DeregisterGatewayInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      GatewayInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
      ]),
      InstanceState: v.intersect([
        InstanceStateSchema,
        v.pipe(v.any(), v.description('The status of the instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeregisterGatewayInstanceResponse' }),
)

export type DeregisterGatewayInstanceResponse = v.InferOutput<
  typeof DeregisterGatewayInstanceResponseSchema
>

export const DescribeBridgeResponseSchema = v.pipe(
  v.partial(v.object({ Bridge: v.intersect([BridgeSchema, v.any()]) })),
  v.metadata({ ref: 'DescribeBridgeResponse' }),
)

export type DescribeBridgeResponse = v.InferOutput<typeof DescribeBridgeResponseSchema>

export const MessagesSchema = v.pipe(
  v.pipe(
    v.object({
      Errors: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of errors that might have been generated from processes on this flow.',
          ),
        ),
      ]),
    }),
    v.description('Messages that provide the state of the flow.'),
  ),
  v.metadata({ ref: 'Messages' }),
)

export type Messages = v.InferOutput<typeof MessagesSchema>

export const DescribeFlowResponseSchema = v.pipe(
  v.partial(
    v.object({
      Flow: v.intersect([FlowSchema, v.any()]),
      Messages: v.intersect([MessagesSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'DescribeFlowResponse' }),
)

export type DescribeFlowResponse = v.InferOutput<typeof DescribeFlowResponseSchema>

export const DescribeGatewayResponseSchema = v.pipe(
  v.partial(v.object({ Gateway: v.intersect([GatewaySchema, v.any()]) })),
  v.metadata({ ref: 'DescribeGatewayResponse' }),
)

export type DescribeGatewayResponse = v.InferOutput<typeof DescribeGatewayResponseSchema>

export const BridgePlacementSchema = v.pipe(
  v.picklist(['AVAILABLE', 'LOCKED']),
  v.metadata({ ref: 'BridgePlacement' }),
)

export type BridgePlacement = v.InferOutput<typeof BridgePlacementSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['CONNECTED', 'DISCONNECTED']),
  v.metadata({ ref: 'ConnectionStatus' }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const GatewayInstanceSchema = v.pipe(
  v.pipe(
    v.object({
      BridgePlacement: v.intersect([
        BridgePlacementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
          ),
        ),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusSchema,
        v.pipe(v.any(), v.description('The connection state of the instance.')),
      ]),
      GatewayArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
      ]),
      GatewayInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the gateway.')),
      ]),
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The managed instance ID generated by the SSM install. This will begin with "mi-".',
          ),
        ),
      ]),
      InstanceMessages: v.optional(v.intersect([ListOfMessageDetailSchema, v.any()])),
      InstanceState: v.intersect([
        InstanceStateSchema,
        v.pipe(v.any(), v.description('The status of the instance.')),
      ]),
      RunningBridgeCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The running bridge count.')),
      ]),
    }),
    v.description('The settings for an instance in a gateway.'),
  ),
  v.metadata({ ref: 'GatewayInstance' }),
)

export type GatewayInstance = v.InferOutput<typeof GatewayInstanceSchema>

export const DescribeGatewayInstanceResponseSchema = v.pipe(
  v.partial(v.object({ GatewayInstance: v.intersect([GatewayInstanceSchema, v.any()]) })),
  v.metadata({ ref: 'DescribeGatewayInstanceResponse' }),
)

export type DescribeGatewayInstanceResponse = v.InferOutput<
  typeof DescribeGatewayInstanceResponseSchema
>

export const DurationUnitsSchema = v.pipe(v.literal('MONTHS'), v.metadata({ ref: 'DurationUnits' }))

export type DurationUnits = v.InferOutput<typeof DurationUnitsSchema>

export const PriceUnitsSchema = v.pipe(v.literal('HOURLY'), v.metadata({ ref: 'PriceUnits' }))

export type PriceUnits = v.InferOutput<typeof PriceUnitsSchema>

export const ResourceTypeSchema = v.pipe(
  v.literal('Mbps_Outbound_Bandwidth'),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      ReservedBitrate: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The amount of outbound bandwidth that is discounted in the offering.'),
          ),
        ]),
      ),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of resource and the unit that is being billed for.'),
        ),
      ]),
    }),
    v.description('A definition of what is being billed for, including the type and amount.'),
  ),
  v.metadata({ ref: 'ResourceSpecification' }),
)

export type ResourceSpecification = v.InferOutput<typeof ResourceSpecificationSchema>

export const OfferingSchema = v.pipe(
  v.pipe(
    v.object({
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of currency that is used for billing. The currencyCode used for all reservations is US dollars.',
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The length of time that your reservation would be active.')),
      ]),
      DurationUnits: v.intersect([
        DurationUnitsSchema,
        v.pipe(v.any(), v.description('The unit of measurement for the duration of the offering.')),
      ]),
      OfferingArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
          ),
        ),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the offering.')),
      ]),
      PricePerUnit: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cost of a single unit. This value, in combination with priceUnits, makes up the rate.',
          ),
        ),
      ]),
      PriceUnits: v.intersect([
        PriceUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate.',
          ),
        ),
      ]),
      ResourceSpecification: v.intersect([
        ResourceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering.',
          ),
        ),
      ]),
    }),
    v.description(
      'A savings plan that reserves a certain amount of outbound bandwidth usage at a discounted rate each month over a period of time.',
    ),
  ),
  v.metadata({ ref: 'Offering' }),
)

export type Offering = v.InferOutput<typeof OfferingSchema>

export const DescribeOfferingResponseSchema = v.pipe(
  v.partial(v.object({ Offering: v.intersect([OfferingSchema, v.any()]) })),
  v.metadata({ ref: 'DescribeOfferingResponse' }),
)

export type DescribeOfferingResponse = v.InferOutput<typeof DescribeOfferingResponseSchema>

export const ReservationStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'EXPIRED', 'PROCESSING', 'CANCELED']),
  v.metadata({ ref: 'ReservationState' }),
)

export type ReservationState = v.InferOutput<typeof ReservationStateSchema>

export const ReservationSchema = v.pipe(
  v.pipe(
    v.object({
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of currency that is used for billing. The currencyCode used for your reservation is US dollars.',
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time that this reservation is active. MediaConnect defines this value in the offering.',
          ),
        ),
      ]),
      DurationUnits: v.intersect([
        DurationUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of measurement for the duration of the reservation. MediaConnect defines this value in the offering.',
          ),
        ),
      ]),
      End: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The day and time that this reservation expires. This value is calculated based on the start date and time that you set and the offering's duration.",
          ),
        ),
      ]),
      OfferingArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that MediaConnect assigns to the offering.',
          ),
        ),
      ]),
      OfferingDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the offering. MediaConnect defines this value in the offering.',
          ),
        ),
      ]),
      PricePerUnit: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cost of a single unit. This value, in combination with priceUnits, makes up the rate. MediaConnect defines this value in the offering.',
          ),
        ),
      ]),
      PriceUnits: v.intersect([
        PriceUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of measurement that is used for billing. This value, in combination with pricePerUnit, makes up the rate. MediaConnect defines this value in the offering.',
          ),
        ),
      ]),
      ReservationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that MediaConnect assigns to the reservation when you purchase an offering.',
          ),
        ),
      ]),
      ReservationName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name that you assigned to the reservation when you purchased the offering.',
          ),
        ),
      ]),
      ReservationState: v.intersect([
        ReservationStateSchema,
        v.pipe(v.any(), v.description('The status of your reservation.')),
      ]),
      ResourceSpecification: v.intersect([
        ResourceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A definition of the amount of outbound bandwidth that you would be reserving if you purchase the offering. MediaConnect defines the values that make up the resourceSpecification in the offering.',
          ),
        ),
      ]),
      Start: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day and time that the reservation becomes active. You set this value when you purchase the offering.',
          ),
        ),
      ]),
    }),
    v.description(
      'A pricing agreement for a discounted rate for a specific outbound bandwidth that your MediaConnect account will use each month over a specific time period. The discounted rate in the reservation applies to outbound bandwidth for all flows from your account until your account reaches the amount of bandwidth in your reservation. If you use more outbound bandwidth than the agreed upon amount in a single month, the overage is charged at the on-demand rate.',
    ),
  ),
  v.metadata({ ref: 'Reservation' }),
)

export type Reservation = v.InferOutput<typeof ReservationSchema>

export const DescribeReservationResponseSchema = v.pipe(
  v.partial(v.object({ Reservation: v.intersect([ReservationSchema, v.any()]) })),
  v.metadata({ ref: 'DescribeReservationResponse' }),
)

export type DescribeReservationResponse = v.InferOutput<typeof DescribeReservationResponseSchema>

export const GrantFlowEntitlementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Entitlements: v.intersect([
        ListOfEntitlementSchema,
        v.pipe(v.any(), v.description('The entitlements that were just granted.')),
      ]),
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the flow that these entitlements were granted to.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GrantFlowEntitlementsResponse' }),
)

export type GrantFlowEntitlementsResponse = v.InferOutput<
  typeof GrantFlowEntitlementsResponseSchema
>

export const GrantFlowEntitlements420ExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GrantFlowEntitlements420Exception' }),
)

export type GrantFlowEntitlements420Exception = v.InferOutput<
  typeof GrantFlowEntitlements420ExceptionSchema
>

export const ListedBridgeSchema = v.pipe(
  v.pipe(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the bridge.')),
      ]),
      BridgeState: v.intersect([BridgeStateSchema, v.any()]),
      BridgeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of the bridge.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the bridge.'))]),
      PlacementArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the gateway associated with the bridge.')),
      ]),
    }),
    v.description('Displays details of the selected bridge.'),
  ),
  v.metadata({ ref: 'ListedBridge' }),
)

export type ListedBridge = v.InferOutput<typeof ListedBridgeSchema>

export const ListOfListedBridgeSchema = v.pipe(
  v.array(ListedBridgeSchema),
  v.metadata({ ref: '__listOfListedBridge' }),
)

export type ListOfListedBridge = v.InferOutput<typeof ListOfListedBridgeSchema>

export const ListBridgesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Bridges: v.intersect([
        ListOfListedBridgeSchema,
        v.pipe(v.any(), v.description('A list of bridge summaries.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListBridges request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListBridges request a second time and specify the NextToken value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBridgesResponse' }),
)

export type ListBridgesResponse = v.InferOutput<typeof ListBridgesResponseSchema>

export const ListedEntitlementSchema = v.pipe(
  v.pipe(
    v.object({
      DataTransferSubscriberFeePercent: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Percentage from 0-100 of the data transfer cost to be billed to the subscriber.',
            ),
          ),
        ]),
      ),
      EntitlementArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the entitlement.')),
      ]),
      EntitlementName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the entitlement.')),
      ]),
    }),
    v.description('An entitlement that has been granted to you from other AWS accounts.'),
  ),
  v.metadata({ ref: 'ListedEntitlement' }),
)

export type ListedEntitlement = v.InferOutput<typeof ListedEntitlementSchema>

export const ListOfListedEntitlementSchema = v.pipe(
  v.array(ListedEntitlementSchema),
  v.metadata({ ref: '__listOfListedEntitlement' }),
)

export type ListOfListedEntitlement = v.InferOutput<typeof ListOfListedEntitlementSchema>

export const ListEntitlementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Entitlements: v.intersect([
        ListOfListedEntitlementSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of entitlements that have been granted to you from other AWS accounts.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListEntitlements request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListEntitlements request a second time and specify the NextToken value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEntitlementsResponse' }),
)

export type ListEntitlementsResponse = v.InferOutput<typeof ListEntitlementsResponseSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['OWNED', 'ENTITLED']),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const ListedFlowSchema = v.pipe(
  v.pipe(
    v.object({
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone that the flow was created in.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the flow.')),
      ]),
      FlowArn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the flow.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the flow.'))]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of source. This value is either owned (originated somewhere other than an AWS Elemental MediaConnect flow owned by another AWS account) or entitled (originated at an AWS Elemental MediaConnect flow owned by another AWS account).',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The current status of the flow.')),
      ]),
      Maintenance: v.optional(v.intersect([MaintenanceSchema, v.any()])),
    }),
    v.description(
      'Provides a summary of a flow, including its ARN, Availability Zone, and source type.',
    ),
  ),
  v.metadata({ ref: 'ListedFlow' }),
)

export type ListedFlow = v.InferOutput<typeof ListedFlowSchema>

export const ListOfListedFlowSchema = v.pipe(
  v.array(ListedFlowSchema),
  v.metadata({ ref: '__listOfListedFlow' }),
)

export type ListOfListedFlow = v.InferOutput<typeof ListOfListedFlowSchema>

export const ListFlowsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Flows: v.intersect([
        ListOfListedFlowSchema,
        v.pipe(v.any(), v.description('A list of flow summaries.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListFlows request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows request a second time and specify the NextToken value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFlowsResponse' }),
)

export type ListFlowsResponse = v.InferOutput<typeof ListFlowsResponseSchema>

export const ListedGatewayInstanceSchema = v.pipe(
  v.pipe(
    v.object({
      GatewayArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the gateway.')),
      ]),
      GatewayInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
      ]),
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The managed instance ID generated by the SSM install. This will begin with "mi-".',
          ),
        ),
      ]),
      InstanceState: v.optional(
        v.intersect([
          InstanceStateSchema,
          v.pipe(v.any(), v.description('The status of the instance.')),
        ]),
      ),
    }),
    v.description('Provides a summary of an instance.'),
  ),
  v.metadata({ ref: 'ListedGatewayInstance' }),
)

export type ListedGatewayInstance = v.InferOutput<typeof ListedGatewayInstanceSchema>

export const ListOfListedGatewayInstanceSchema = v.pipe(
  v.array(ListedGatewayInstanceSchema),
  v.metadata({ ref: '__listOfListedGatewayInstance' }),
)

export type ListOfListedGatewayInstance = v.InferOutput<typeof ListOfListedGatewayInstanceSchema>

export const ListGatewayInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Instances: v.intersect([
        ListOfListedGatewayInstanceSchema,
        v.pipe(v.any(), v.description('A list of instance summaries.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListInstances request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListInstances request a second time and specify the NextToken value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGatewayInstancesResponse' }),
)

export type ListGatewayInstancesResponse = v.InferOutput<typeof ListGatewayInstancesResponseSchema>

export const ListedGatewaySchema = v.pipe(
  v.pipe(
    v.object({
      GatewayArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the gateway.')),
      ]),
      GatewayState: v.intersect([GatewayStateSchema, v.any()]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the gateway.'))]),
    }),
    v.description('Provides a summary of a gateway, including its name, ARN, and status.'),
  ),
  v.metadata({ ref: 'ListedGateway' }),
)

export type ListedGateway = v.InferOutput<typeof ListedGatewaySchema>

export const ListOfListedGatewaySchema = v.pipe(
  v.array(ListedGatewaySchema),
  v.metadata({ ref: '__listOfListedGateway' }),
)

export type ListOfListedGateway = v.InferOutput<typeof ListOfListedGatewaySchema>

export const ListGatewaysResponseSchema = v.pipe(
  v.partial(
    v.object({
      Gateways: v.intersect([
        ListOfListedGatewaySchema,
        v.pipe(v.any(), v.description('A list of gateway summaries.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListGateways request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListGateways request a second time and specify the NextToken value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGatewaysResponse' }),
)

export type ListGatewaysResponse = v.InferOutput<typeof ListGatewaysResponseSchema>

export const ListOfOfferingSchema = v.pipe(
  v.array(OfferingSchema),
  v.metadata({ ref: '__listOfOffering' }),
)

export type ListOfOffering = v.InferOutput<typeof ListOfOfferingSchema>

export const ListOfferingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListOfferings request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value.',
          ),
        ),
      ]),
      Offerings: v.intersect([
        ListOfOfferingSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of offerings that are available to this account in the current AWS Region.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOfferingsResponse' }),
)

export type ListOfferingsResponse = v.InferOutput<typeof ListOfferingsResponseSchema>

export const ListOfReservationSchema = v.pipe(
  v.array(ReservationSchema),
  v.metadata({ ref: '__listOfReservation' }),
)

export type ListOfReservation = v.InferOutput<typeof ListOfReservationSchema>

export const ListReservationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that identifies which batch of results that you want to see. For example, you submit a ListReservations request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListReservations request a second time and specify the NextToken value.',
          ),
        ),
      ]),
      Reservations: v.intersect([
        ListOfReservationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of all reservations that have been purchased by this account in the current AWS Region.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListReservationsResponse' }),
)

export type ListReservationsResponse = v.InferOutput<typeof ListReservationsResponseSchema>

export const MapOfStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: '__mapOf__string' }),
)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PurchaseOfferingResponseSchema = v.pipe(
  v.partial(v.object({ Reservation: v.intersect([ReservationSchema, v.any()]) })),
  v.metadata({ ref: 'PurchaseOfferingResponse' }),
)

export type PurchaseOfferingResponse = v.InferOutput<typeof PurchaseOfferingResponseSchema>

export const RemoveBridgeOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([StringSchema, v.any()]),
      OutputName: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'RemoveBridgeOutputResponse' }),
)

export type RemoveBridgeOutputResponse = v.InferOutput<typeof RemoveBridgeOutputResponseSchema>

export const RemoveBridgeSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([StringSchema, v.any()]),
      SourceName: v.intersect([StringSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'RemoveBridgeSourceResponse' }),
)

export type RemoveBridgeSourceResponse = v.InferOutput<typeof RemoveBridgeSourceResponseSchema>

export const RemoveFlowMediaStreamResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the flow.')),
      ]),
      MediaStreamName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the media stream that was removed.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveFlowMediaStreamResponse' }),
)

export type RemoveFlowMediaStreamResponse = v.InferOutput<
  typeof RemoveFlowMediaStreamResponseSchema
>

export const RemoveFlowOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the flow that is associated with the output you removed.'),
        ),
      ]),
      OutputArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the output that was removed.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveFlowOutputResponse' }),
)

export type RemoveFlowOutputResponse = v.InferOutput<typeof RemoveFlowOutputResponseSchema>

export const RemoveFlowSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the flow that is associated with the source you removed.'),
        ),
      ]),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the source that was removed.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveFlowSourceResponse' }),
)

export type RemoveFlowSourceResponse = v.InferOutput<typeof RemoveFlowSourceResponseSchema>

export const RemoveFlowVpcInterfaceResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the flow that is associated with the VPC interface you removed.',
          ),
        ),
      ]),
      NonDeletedNetworkInterfaceIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'IDs of network interfaces associated with the removed VPC interface that Media Connect was unable to remove.',
          ),
        ),
      ]),
      VpcInterfaceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the VPC interface that was removed.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveFlowVpcInterfaceResponse' }),
)

export type RemoveFlowVpcInterfaceResponse = v.InferOutput<
  typeof RemoveFlowVpcInterfaceResponseSchema
>

export const RevokeFlowEntitlementResponseSchema = v.pipe(
  v.partial(
    v.object({
      EntitlementArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the entitlement that was revoked.')),
      ]),
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the flow that the entitlement was revoked from.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RevokeFlowEntitlementResponse' }),
)

export type RevokeFlowEntitlementResponse = v.InferOutput<
  typeof RevokeFlowEntitlementResponseSchema
>

export const StartFlowResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that you started.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the flow when the StartFlow process begins.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartFlowResponse' }),
)

export type StartFlowResponse = v.InferOutput<typeof StartFlowResponseSchema>

export const StopFlowResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that you stopped.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the flow when the StopFlow process begins.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopFlowResponse' }),
)

export type StopFlowResponse = v.InferOutput<typeof StopFlowResponseSchema>

export const UpdateBridgeResponseSchema = v.pipe(
  v.partial(v.object({ Bridge: v.intersect([BridgeSchema, v.any()]) })),
  v.metadata({ ref: 'UpdateBridgeResponse' }),
)

export type UpdateBridgeResponse = v.InferOutput<typeof UpdateBridgeResponseSchema>

export const UpdateBridgeOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the bridge.')),
      ]),
      Output: v.intersect([
        BridgeOutputSchema,
        v.pipe(v.any(), v.description('The output that you updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBridgeOutputResponse' }),
)

export type UpdateBridgeOutputResponse = v.InferOutput<typeof UpdateBridgeOutputResponseSchema>

export const UpdateBridgeSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the bridge.')),
      ]),
      Source: v.intersect([BridgeSourceSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'UpdateBridgeSourceResponse' }),
)

export type UpdateBridgeSourceResponse = v.InferOutput<typeof UpdateBridgeSourceResponseSchema>

export const DesiredStateSchema = v.pipe(
  v.picklist(['ACTIVE', 'STANDBY', 'DELETED']),
  v.metadata({ ref: 'DesiredState' }),
)

export type DesiredState = v.InferOutput<typeof DesiredStateSchema>

export const UpdateBridgeStateResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the bridge.')),
      ]),
      DesiredState: v.intersect([
        DesiredStateSchema,
        v.pipe(v.any(), v.description('The state of the bridge. ACTIVE or STANDBY.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBridgeStateResponse' }),
)

export type UpdateBridgeStateResponse = v.InferOutput<typeof UpdateBridgeStateResponseSchema>

export const UpdateFlowResponseSchema = v.pipe(
  v.partial(v.object({ Flow: v.intersect([FlowSchema, v.any()]) })),
  v.metadata({ ref: 'UpdateFlowResponse' }),
)

export type UpdateFlowResponse = v.InferOutput<typeof UpdateFlowResponseSchema>

export const UpdateFlowEntitlementResponseSchema = v.pipe(
  v.partial(
    v.object({
      Entitlement: v.intersect([
        EntitlementSchema,
        v.pipe(
          v.any(),
          v.description('The new configuration of the entitlement that you updated.'),
        ),
      ]),
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that this entitlement was granted on.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFlowEntitlementResponse' }),
)

export type UpdateFlowEntitlementResponse = v.InferOutput<
  typeof UpdateFlowEntitlementResponseSchema
>

export const UpdateFlowMediaStreamResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the flow that is associated with the media stream that you updated.',
          ),
        ),
      ]),
      MediaStream: v.intersect([
        MediaStreamSchema,
        v.pipe(v.any(), v.description('The media stream that you updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFlowMediaStreamResponse' }),
)

export type UpdateFlowMediaStreamResponse = v.InferOutput<
  typeof UpdateFlowMediaStreamResponseSchema
>

export const UpdateFlowOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the flow that is associated with the updated output.'),
        ),
      ]),
      Output: v.intersect([
        OutputSchema,
        v.pipe(v.any(), v.description('The new settings of the output that you updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFlowOutputResponse' }),
)

export type UpdateFlowOutputResponse = v.InferOutput<typeof UpdateFlowOutputResponseSchema>

export const UpdateFlowSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      FlowArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the flow that you want to update.')),
      ]),
      Source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The settings for the source of the flow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFlowSourceResponse' }),
)

export type UpdateFlowSourceResponse = v.InferOutput<typeof UpdateFlowSourceResponseSchema>

export const UpdateGatewayInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      BridgePlacement: v.intersect([
        BridgePlacementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
          ),
        ),
      ]),
      GatewayInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGatewayInstanceResponse' }),
)

export type UpdateGatewayInstanceResponse = v.InferOutput<
  typeof UpdateGatewayInstanceResponseSchema
>

export const ListOfAddBridgeOutputRequestSchema = v.pipe(
  v.array(AddBridgeOutputRequestSchema),
  v.metadata({ ref: '__listOfAddBridgeOutputRequest' }),
)

export type ListOfAddBridgeOutputRequest = v.InferOutput<typeof ListOfAddBridgeOutputRequestSchema>

export const AddBridgeOutputsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Outputs: v.intersect([
        ListOfAddBridgeOutputRequestSchema,
        v.pipe(v.any(), v.description('The outputs that you want to add to this bridge.')),
      ]),
    }),
    v.description('A request to add outputs to the specified bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeOutputsRequest' }),
)

export type AddBridgeOutputsRequest = v.InferOutput<typeof AddBridgeOutputsRequestSchema>

export const ListOfAddBridgeSourceRequestSchema = v.pipe(
  v.array(AddBridgeSourceRequestSchema),
  v.metadata({ ref: '__listOfAddBridgeSourceRequest' }),
)

export type ListOfAddBridgeSourceRequest = v.InferOutput<typeof ListOfAddBridgeSourceRequestSchema>

export const AddBridgeSourcesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Sources: v.intersect([
        ListOfAddBridgeSourceRequestSchema,
        v.pipe(v.any(), v.description('The sources that you want to add to this bridge.')),
      ]),
    }),
    v.description('A request to add sources to the specified bridge.'),
  ),
  v.metadata({ ref: 'AddBridgeSourcesRequest' }),
)

export type AddBridgeSourcesRequest = v.InferOutput<typeof AddBridgeSourcesRequestSchema>

export const AddEgressGatewayBridgeRequestSchema = v.pipe(
  v.object({
    MaxBitrate: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
    ]),
  }),
  v.metadata({ ref: 'AddEgressGatewayBridgeRequest' }),
)

export type AddEgressGatewayBridgeRequest = v.InferOutput<
  typeof AddEgressGatewayBridgeRequestSchema
>

export const ListOfAddMediaStreamRequestSchema = v.pipe(
  v.array(AddMediaStreamRequestSchema),
  v.metadata({ ref: '__listOfAddMediaStreamRequest' }),
)

export type ListOfAddMediaStreamRequest = v.InferOutput<typeof ListOfAddMediaStreamRequestSchema>

export const AddFlowMediaStreamsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MediaStreams: v.intersect([
        ListOfAddMediaStreamRequestSchema,
        v.pipe(v.any(), v.description('The media streams that you want to add to the flow.')),
      ]),
    }),
    v.description('A request to add media streams to the flow.'),
  ),
  v.metadata({ ref: 'AddFlowMediaStreamsRequest' }),
)

export type AddFlowMediaStreamsRequest = v.InferOutput<typeof AddFlowMediaStreamsRequestSchema>

export const ListOfAddOutputRequestSchema = v.pipe(
  v.array(AddOutputRequestSchema),
  v.metadata({ ref: '__listOfAddOutputRequest' }),
)

export type ListOfAddOutputRequest = v.InferOutput<typeof ListOfAddOutputRequestSchema>

export const AddFlowOutputsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Outputs: v.intersect([
        ListOfAddOutputRequestSchema,
        v.pipe(v.any(), v.description('A list of outputs that you want to add.')),
      ]),
    }),
    v.description('A request to add outputs to the specified flow.'),
  ),
  v.metadata({ ref: 'AddFlowOutputsRequest' }),
)

export type AddFlowOutputsRequest = v.InferOutput<typeof AddFlowOutputsRequestSchema>

export const ListOfSetSourceRequestSchema = v.pipe(
  v.array(SetSourceRequestSchema),
  v.metadata({ ref: '__listOfSetSourceRequest' }),
)

export type ListOfSetSourceRequest = v.InferOutput<typeof ListOfSetSourceRequestSchema>

export const AddFlowSourcesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Sources: v.intersect([
        ListOfSetSourceRequestSchema,
        v.pipe(v.any(), v.description('A list of sources that you want to add.')),
      ]),
    }),
    v.description('A request to add sources to the flow.'),
  ),
  v.metadata({ ref: 'AddFlowSourcesRequest' }),
)

export type AddFlowSourcesRequest = v.InferOutput<typeof AddFlowSourcesRequestSchema>

export const ListOfVpcInterfaceRequestSchema = v.pipe(
  v.array(VpcInterfaceRequestSchema),
  v.metadata({ ref: '__listOfVpcInterfaceRequest' }),
)

export type ListOfVpcInterfaceRequest = v.InferOutput<typeof ListOfVpcInterfaceRequestSchema>

export const AddFlowVpcInterfacesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      VpcInterfaces: v.intersect([
        ListOfVpcInterfaceRequestSchema,
        v.pipe(v.any(), v.description('A list of VPC interfaces that you want to add.')),
      ]),
    }),
    v.description('A request to add VPC interfaces to the flow.'),
  ),
  v.metadata({ ref: 'AddFlowVpcInterfacesRequest' }),
)

export type AddFlowVpcInterfacesRequest = v.InferOutput<typeof AddFlowVpcInterfacesRequestSchema>

export const AddIngressGatewayBridgeRequestSchema = v.pipe(
  v.object({
    MaxBitrate: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
    ]),
    MaxOutputs: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of expected outputs.')),
    ]),
  }),
  v.metadata({ ref: 'AddIngressGatewayBridgeRequest' }),
)

export type AddIngressGatewayBridgeRequest = v.InferOutput<
  typeof AddIngressGatewayBridgeRequestSchema
>

export const AddMaintenanceSchema = v.pipe(
  v.pipe(
    v.object({
      MaintenanceDay: v.intersect([
        MaintenanceDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
          ),
        ),
      ]),
      MaintenanceStartHour: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
          ),
        ),
      ]),
    }),
    v.description('Create maintenance setting for a flow'),
  ),
  v.metadata({ ref: 'AddMaintenance' }),
)

export type AddMaintenance = v.InferOutput<typeof AddMaintenanceSchema>

export const CreateBridgeRequestSchema = v.pipe(
  v.pipe(
    v.object({
      EgressGatewayBridge: v.optional(
        v.intersect([
          AddEgressGatewayBridgeRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
            ),
          ),
        ]),
      ),
      IngressGatewayBridge: v.optional(
        v.intersect([
          AddIngressGatewayBridgeRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the bridge. This name can not be modified after the bridge is created.',
          ),
        ),
      ]),
      Outputs: v.optional(
        v.intersect([
          ListOfAddBridgeOutputRequestSchema,
          v.pipe(v.any(), v.description('The outputs that you want to add to this bridge.')),
        ]),
      ),
      PlacementArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The bridge placement Amazon Resource Number (ARN).')),
      ]),
      SourceFailoverConfig: v.optional(
        v.intersect([
          FailoverConfigSchema,
          v.pipe(v.any(), v.description('The settings for source failover.')),
        ]),
      ),
      Sources: v.intersect([
        ListOfAddBridgeSourceRequestSchema,
        v.pipe(v.any(), v.description('The sources that you want to add to this bridge.')),
      ]),
    }),
    v.description('Creates a new bridge. The request must include one source.'),
  ),
  v.metadata({ ref: 'CreateBridgeRequest' }),
)

export type CreateBridgeRequest = v.InferOutput<typeof CreateBridgeRequestSchema>

export const ListOfGrantEntitlementRequestSchema = v.pipe(
  v.array(GrantEntitlementRequestSchema),
  v.metadata({ ref: '__listOfGrantEntitlementRequest' }),
)

export type ListOfGrantEntitlementRequest = v.InferOutput<
  typeof ListOfGrantEntitlementRequestSchema
>

export const CreateFlowRequestSchema = v.pipe(
  v.pipe(
    v.object({
      AvailabilityZone: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
            ),
          ),
        ]),
      ),
      Entitlements: v.optional(
        v.intersect([
          ListOfGrantEntitlementRequestSchema,
          v.pipe(v.any(), v.description('The entitlements that you want to grant on a flow.')),
        ]),
      ),
      MediaStreams: v.optional(
        v.intersect([
          ListOfAddMediaStreamRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the flow.'))]),
      Outputs: v.optional(
        v.intersect([
          ListOfAddOutputRequestSchema,
          v.pipe(v.any(), v.description('The outputs that you want to add to this flow.')),
        ]),
      ),
      Source: v.optional(v.intersect([SetSourceRequestSchema, v.any()])),
      SourceFailoverConfig: v.optional(v.intersect([FailoverConfigSchema, v.any()])),
      Sources: v.optional(v.intersect([ListOfSetSourceRequestSchema, v.any()])),
      VpcInterfaces: v.optional(
        v.intersect([
          ListOfVpcInterfaceRequestSchema,
          v.pipe(v.any(), v.description('The VPC interfaces you want on the flow.')),
        ]),
      ),
      Maintenance: v.optional(v.intersect([AddMaintenanceSchema, v.any()])),
    }),
    v.description(
      'Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).',
    ),
  ),
  v.metadata({ ref: 'CreateFlowRequest' }),
)

export type CreateFlowRequest = v.InferOutput<typeof CreateFlowRequestSchema>

export const CreateGatewayRequestSchema = v.pipe(
  v.pipe(
    v.object({
      EgressCidrBlocks: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the gateway. This name can not be modified after the gateway is created.',
          ),
        ),
      ]),
      Networks: v.intersect([
        ListOfGatewayNetworkSchema,
        v.pipe(v.any(), v.description('The list of networks that you want to add.')),
      ]),
    }),
    v.description(
      'Creates a new gateway. The request must include at least one network (up to 4).',
    ),
  ),
  v.metadata({ ref: 'CreateGatewayRequest' }),
)

export type CreateGatewayRequest = v.InferOutput<typeof CreateGatewayRequestSchema>

export const DeleteBridgeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBridgeRequest' }),
)

export type DeleteBridgeRequest = v.InferOutput<typeof DeleteBridgeRequestSchema>

export const DeleteFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFlowRequest' }),
)

export type DeleteFlowRequest = v.InferOutput<typeof DeleteFlowRequestSchema>

export const DeleteGatewayRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGatewayRequest' }),
)

export type DeleteGatewayRequest = v.InferOutput<typeof DeleteGatewayRequestSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DeregisterGatewayInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterGatewayInstanceRequest' }),
)

export type DeregisterGatewayInstanceRequest = v.InferOutput<
  typeof DeregisterGatewayInstanceRequestSchema
>

export const DescribeBridgeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBridgeRequest' }),
)

export type DescribeBridgeRequest = v.InferOutput<typeof DescribeBridgeRequestSchema>

export const DescribeFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeFlowRequest' }),
)

export type DescribeFlowRequest = v.InferOutput<typeof DescribeFlowRequestSchema>

export const DescribeGatewayInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeGatewayInstanceRequest' }),
)

export type DescribeGatewayInstanceRequest = v.InferOutput<
  typeof DescribeGatewayInstanceRequestSchema
>

export const DescribeGatewayRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeGatewayRequest' }),
)

export type DescribeGatewayRequest = v.InferOutput<typeof DescribeGatewayRequestSchema>

export const DescribeOfferingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeOfferingRequest' }),
)

export type DescribeOfferingRequest = v.InferOutput<typeof DescribeOfferingRequestSchema>

export const DescribeReservationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeReservationRequest' }),
)

export type DescribeReservationRequest = v.InferOutput<typeof DescribeReservationRequestSchema>

export const GrantFlowEntitlementsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Entitlements: v.intersect([
        ListOfGrantEntitlementRequestSchema,
        v.pipe(v.any(), v.description('The list of entitlements that you want to grant.')),
      ]),
    }),
    v.description('A request to grant entitlements on a flow.'),
  ),
  v.metadata({ ref: 'GrantFlowEntitlementsRequest' }),
)

export type GrantFlowEntitlementsRequest = v.InferOutput<typeof GrantFlowEntitlementsRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListBridgesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBridgesRequest' }),
)

export type ListBridgesRequest = v.InferOutput<typeof ListBridgesRequestSchema>

export const ListEntitlementsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListEntitlementsRequest' }),
)

export type ListEntitlementsRequest = v.InferOutput<typeof ListEntitlementsRequestSchema>

export const ListFlowsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFlowsRequest' }),
)

export type ListFlowsRequest = v.InferOutput<typeof ListFlowsRequestSchema>

export const ListGatewayInstancesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListGatewayInstancesRequest' }),
)

export type ListGatewayInstancesRequest = v.InferOutput<typeof ListGatewayInstancesRequestSchema>

export const ListGatewaysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListGatewaysRequest' }),
)

export type ListGatewaysRequest = v.InferOutput<typeof ListGatewaysRequestSchema>

export const ListOfferingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOfferingsRequest' }),
)

export type ListOfferingsRequest = v.InferOutput<typeof ListOfferingsRequestSchema>

export const ListReservationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListReservationsRequest' }),
)

export type ListReservationsRequest = v.InferOutput<typeof ListReservationsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PurchaseOfferingRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ReservationName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name that you want to use for the reservation.')),
      ]),
      Start: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
          ),
        ),
      ]),
    }),
    v.description('A request to purchase a offering.'),
  ),
  v.metadata({ ref: 'PurchaseOfferingRequest' }),
)

export type PurchaseOfferingRequest = v.InferOutput<typeof PurchaseOfferingRequestSchema>

export const RemoveBridgeOutputRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveBridgeOutputRequest' }),
)

export type RemoveBridgeOutputRequest = v.InferOutput<typeof RemoveBridgeOutputRequestSchema>

export const RemoveBridgeSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveBridgeSourceRequest' }),
)

export type RemoveBridgeSourceRequest = v.InferOutput<typeof RemoveBridgeSourceRequestSchema>

export const RemoveFlowMediaStreamRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveFlowMediaStreamRequest' }),
)

export type RemoveFlowMediaStreamRequest = v.InferOutput<typeof RemoveFlowMediaStreamRequestSchema>

export const RemoveFlowOutputRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveFlowOutputRequest' }),
)

export type RemoveFlowOutputRequest = v.InferOutput<typeof RemoveFlowOutputRequestSchema>

export const RemoveFlowSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveFlowSourceRequest' }),
)

export type RemoveFlowSourceRequest = v.InferOutput<typeof RemoveFlowSourceRequestSchema>

export const RemoveFlowVpcInterfaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveFlowVpcInterfaceRequest' }),
)

export type RemoveFlowVpcInterfaceRequest = v.InferOutput<
  typeof RemoveFlowVpcInterfaceRequestSchema
>

export const RevokeFlowEntitlementRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RevokeFlowEntitlementRequest' }),
)

export type RevokeFlowEntitlementRequest = v.InferOutput<typeof RevokeFlowEntitlementRequestSchema>

export const StartFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartFlowRequest' }),
)

export type StartFlowRequest = v.InferOutput<typeof StartFlowRequestSchema>

export const StopFlowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopFlowRequest' }),
)

export type StopFlowRequest = v.InferOutput<typeof StopFlowRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      ]),
    }),
    v.description(
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    ),
  ),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateBridgeFlowSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the cloud flow to use as a source of this bridge.'),
          ),
        ]),
        FlowVpcInterfaceAttachment: v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface attachment to use for this source.'),
          ),
        ]),
      }),
    ),
    v.description('Update the flow source of the bridge.'),
  ),
  v.metadata({ ref: 'UpdateBridgeFlowSourceRequest' }),
)

export type UpdateBridgeFlowSourceRequest = v.InferOutput<
  typeof UpdateBridgeFlowSourceRequestSchema
>

export const UpdateBridgeNetworkOutputRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IpAddress: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The network output IP Address.')),
        ]),
        NetworkName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The network output's gateway network name.")),
        ]),
        Port: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The network output port.')),
        ]),
        Protocol: v.intersect([
          ProtocolSchema,
          v.pipe(v.any(), v.description('The network output protocol.')),
        ]),
        Ttl: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The network output TTL.')),
        ]),
      }),
    ),
    v.description('Update an existing network output.'),
  ),
  v.metadata({ ref: 'UpdateBridgeNetworkOutputRequest' }),
)

export type UpdateBridgeNetworkOutputRequest = v.InferOutput<
  typeof UpdateBridgeNetworkOutputRequestSchema
>

export const UpdateBridgeNetworkSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MulticastIp: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The network source multicast IP.')),
        ]),
        NetworkName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The network source's gateway network name.")),
        ]),
        Port: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The network source port.')),
        ]),
        Protocol: v.intersect([
          ProtocolSchema,
          v.pipe(v.any(), v.description('The network source protocol.')),
        ]),
      }),
    ),
    v.description('Update the network source of the bridge.'),
  ),
  v.metadata({ ref: 'UpdateBridgeNetworkSourceRequest' }),
)

export type UpdateBridgeNetworkSourceRequest = v.InferOutput<
  typeof UpdateBridgeNetworkSourceRequestSchema
>

export const UpdateBridgeOutputRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ NetworkOutput: v.intersect([UpdateBridgeNetworkOutputRequestSchema, v.any()]) }),
    ),
    v.description('The fields that you want to update in the bridge output.'),
  ),
  v.metadata({ ref: 'UpdateBridgeOutputRequest' }),
)

export type UpdateBridgeOutputRequest = v.InferOutput<typeof UpdateBridgeOutputRequestSchema>

export const UpdateEgressGatewayBridgeRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxBitrate: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Update an existing egress-type bridge.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEgressGatewayBridgeRequest' }),
)

export type UpdateEgressGatewayBridgeRequest = v.InferOutput<
  typeof UpdateEgressGatewayBridgeRequestSchema
>

export const UpdateIngressGatewayBridgeRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxBitrate: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
      ]),
      MaxOutputs: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of expected outputs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateIngressGatewayBridgeRequest' }),
)

export type UpdateIngressGatewayBridgeRequest = v.InferOutput<
  typeof UpdateIngressGatewayBridgeRequestSchema
>

export const UpdateFailoverConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailoverMode: v.intersect([
          FailoverModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
        ]),
        RecoveryWindow: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Recovery window time to look for dash-7 packets')),
        ]),
        SourcePriority: v.intersect([
          SourcePrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
        ]),
        State: v.intersect([StateSchema, v.any()]),
      }),
    ),
    v.description('The settings for source failover.'),
  ),
  v.metadata({ ref: 'UpdateFailoverConfig' }),
)

export type UpdateFailoverConfig = v.InferOutput<typeof UpdateFailoverConfigSchema>

export const UpdateBridgeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EgressGatewayBridge: v.intersect([UpdateEgressGatewayBridgeRequestSchema, v.any()]),
        IngressGatewayBridge: v.intersect([UpdateIngressGatewayBridgeRequestSchema, v.any()]),
        SourceFailoverConfig: v.intersect([UpdateFailoverConfigSchema, v.any()]),
      }),
    ),
    v.description('A request to update the bridge.'),
  ),
  v.metadata({ ref: 'UpdateBridgeRequest' }),
)

export type UpdateBridgeRequest = v.InferOutput<typeof UpdateBridgeRequestSchema>

export const UpdateBridgeSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowSource: v.intersect([UpdateBridgeFlowSourceRequestSchema, v.any()]),
        NetworkSource: v.intersect([UpdateBridgeNetworkSourceRequestSchema, v.any()]),
      }),
    ),
    v.description('The fields that you want to update in the bridge source.'),
  ),
  v.metadata({ ref: 'UpdateBridgeSourceRequest' }),
)

export type UpdateBridgeSourceRequest = v.InferOutput<typeof UpdateBridgeSourceRequestSchema>

export const UpdateBridgeStateRequestSchema = v.pipe(
  v.pipe(
    v.object({ DesiredState: v.intersect([DesiredStateSchema, v.any()]) }),
    v.description('A request to update the bridge state.'),
  ),
  v.metadata({ ref: 'UpdateBridgeStateRequest' }),
)

export type UpdateBridgeStateRequest = v.InferOutput<typeof UpdateBridgeStateRequestSchema>

export const UpdateEncryptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Algorithm: v.intersect([
          AlgorithmSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
        ]),
        ConstantInitializationVector: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
        ]),
        DeviceId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
        KeyType: v.intersect([
          KeyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
        ]),
        Region: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
        ResourceId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
        RoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
        ]),
        SecretArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
        ]),
        Url: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the encryption of the flow.'),
  ),
  v.metadata({ ref: 'UpdateEncryption' }),
)

export type UpdateEncryption = v.InferOutput<typeof UpdateEncryptionSchema>

export const UpdateFlowEntitlementRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
            ),
          ),
        ]),
        Encryption: v.intersect([
          UpdateEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of encryption that will be used on the output associated with this entitlement. Allowable encryption types: static-key, speke.',
            ),
          ),
        ]),
        EntitlementStatus: v.intersect([
          EntitlementStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
            ),
          ),
        ]),
        Subscribers: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The entitlement fields that you want to update.'),
  ),
  v.metadata({ ref: 'UpdateFlowEntitlementRequest' }),
)

export type UpdateFlowEntitlementRequest = v.InferOutput<typeof UpdateFlowEntitlementRequestSchema>

export const UpdateFlowMediaStreamRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          MediaStreamAttributesRequestSchema,
          v.pipe(
            v.any(),
            v.description('The attributes that you want to assign to the media stream.'),
          ),
        ]),
        ClockRate: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
            ),
          ),
        ]),
        Description: v.intersect([StringSchema, v.pipe(v.any(), v.description('Description'))]),
        MediaStreamType: v.intersect([
          MediaStreamTypeSchema,
          v.pipe(v.any(), v.description('The type of media stream.')),
        ]),
        VideoFormat: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The resolution of the video.')),
        ]),
      }),
    ),
    v.description('The fields that you want to update in the media stream.'),
  ),
  v.metadata({ ref: 'UpdateFlowMediaStreamRequest' }),
)

export type UpdateFlowMediaStreamRequest = v.InferOutput<typeof UpdateFlowMediaStreamRequestSchema>

export const UpdateFlowOutputRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CidrAllowList: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
            ),
          ),
        ]),
        Destination: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The IP address where you want to send the output.')),
        ]),
        Encryption: v.intersect([
          UpdateEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of key used for the encryption. If no keyType is provided, the service will use the default setting (static-key). Allowable encryption types: static-key.',
            ),
          ),
        ]),
        MaxLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ]),
        MediaStreamOutputConfigurations: v.intersect([
          ListOfMediaStreamOutputConfigurationRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that are associated with the output, and the parameters for those associations.',
            ),
          ),
        ]),
        MinLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ]),
        Port: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The port to use when content is distributed to this output.'),
          ),
        ]),
        Protocol: v.intersect([
          ProtocolSchema,
          v.pipe(v.any(), v.description('The protocol to use for the output.')),
        ]),
        RemoteId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The remote ID for the Zixi-pull stream.')),
        ]),
        SenderControlPort: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ]),
        SenderIpAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ]),
        SmoothingLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
        ]),
        StreamId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ]),
        VpcInterfaceAttachment: v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description('The name of the VPC interface attachment to use for this output.'),
          ),
        ]),
      }),
    ),
    v.description('The fields that you want to update in the output.'),
  ),
  v.metadata({ ref: 'UpdateFlowOutputRequest' }),
)

export type UpdateFlowOutputRequest = v.InferOutput<typeof UpdateFlowOutputRequestSchema>

export const UpdateMaintenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaintenanceDay: v.intersect([
          MaintenanceDaySchema,
          v.pipe(
            v.any(),
            v.description(
              'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
            ),
          ),
        ]),
        MaintenanceScheduledDate: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
            ),
          ),
        ]),
        MaintenanceStartHour: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Update maintenance setting for a flow'),
  ),
  v.metadata({ ref: 'UpdateMaintenance' }),
)

export type UpdateMaintenance = v.InferOutput<typeof UpdateMaintenanceSchema>

export const UpdateFlowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceFailoverConfig: v.intersect([UpdateFailoverConfigSchema, v.any()]),
        Maintenance: v.intersect([UpdateMaintenanceSchema, v.any()]),
      }),
    ),
    v.description('A request to update flow.'),
  ),
  v.metadata({ ref: 'UpdateFlowRequest' }),
)

export type UpdateFlowRequest = v.InferOutput<typeof UpdateFlowRequestSchema>

export const UpdateGatewayBridgeSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BridgeArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the bridge feeding this flow.')),
        ]),
        VpcInterfaceAttachment: v.intersect([
          VpcInterfaceAttachmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the VPC interface attachment to use for this bridge source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The source configuration for cloud flows receiving a stream from a bridge.'),
  ),
  v.metadata({ ref: 'UpdateGatewayBridgeSourceRequest' }),
)

export type UpdateGatewayBridgeSourceRequest = v.InferOutput<
  typeof UpdateGatewayBridgeSourceRequestSchema
>

export const UpdateFlowSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Decryption: v.intersect([
          UpdateEncryptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of encryption used on the content ingested from this source. Allowable encryption types: static-key.',
            ),
          ),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
        ]),
        EntitlementArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
            ),
          ),
        ]),
        IngestPort: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The port that the flow will be listening on for incoming content.'),
          ),
        ]),
        MaxBitrate: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.'),
          ),
        ]),
        MaxLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ]),
        MaxSyncBuffer: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
        ]),
        MediaStreamSourceConfigurations: v.intersect([
          ListOfMediaStreamSourceConfigurationRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
        ]),
        MinLatency: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ]),
        Protocol: v.intersect([
          ProtocolSchema,
          v.pipe(v.any(), v.description('The protocol that is used by the source.')),
        ]),
        SenderControlPort: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ]),
        SenderIpAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ]),
        SourceListenerAddress: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Source IP or domain name for SRT-caller protocol.')),
        ]),
        SourceListenerPort: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Source port for SRT-caller protocol.')),
        ]),
        StreamId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ]),
        VpcInterfaceName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the VPC interface to use for this source.')),
        ]),
        WhitelistCidr: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ]),
        GatewayBridgeSource: v.intersect([
          UpdateGatewayBridgeSourceRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A request to update the source of a flow.'),
  ),
  v.metadata({ ref: 'UpdateFlowSourceRequest' }),
)

export type UpdateFlowSourceRequest = v.InferOutput<typeof UpdateFlowSourceRequestSchema>

export const UpdateGatewayInstanceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BridgePlacement: v.intersect([
          BridgePlacementSchema,
          v.pipe(
            v.any(),
            v.description(
              'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A request to update gateway instance state.'),
  ),
  v.metadata({ ref: 'UpdateGatewayInstanceRequest' }),
)

export type UpdateGatewayInstanceRequest = v.InferOutput<typeof UpdateGatewayInstanceRequestSchema>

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
