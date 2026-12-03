import { t, type UnwrapSchema } from 'elysia'
import {
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BlackoutSlateSchema,
  CdiInputResolutionSchema,
  FeatureActivationsSchema,
  GlobalConfigurationSchema,
  InputAttachmentSchema,
  InputCodecSchema,
  InputDestinationRequestSchema,
  InputDeviceConfiguredInputSchema,
  InputDeviceRequestSchema,
  InputDeviceSettingsSchema,
  InputMaximumBitrateSchema,
  InputResolutionSchema,
  InputSourceRequestSchema,
  InputWhitelistRuleCidrSchema,
  MaintenanceDaySchema,
  MediaConnectFlowRequestSchema,
  MotionGraphicsConfigurationSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  NielsenConfigurationSchema,
  OutputDestinationSchema,
  PreferredChannelPipelineSchema,
  ReservationAutomaticRenewalSchema,
  TimecodeConfigSchema,
  IntegerSchema,
  IntegerMin0Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin1Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin800Max3000Schema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionSchema,
  ListOfOutputGroupSchema,
  ListOfScheduleActionSchema,
  ListOfVideoDescriptionSchema,
  ListOfStringSchema,
  StringSchema,
  StringPattern010920300Schema,
} from '../../components/schemas'

export const ProdModel = {
  AcceptInputDeviceTransferParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  AcceptInputDeviceTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteBody: t.Object({
    channelIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    inputIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    inputSecurityGroupIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    multiplexIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
  }),
  BatchStartHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchStartBody: t.Object({
    channelIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    multiplexIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
  }),
  BatchStopHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchStopBody: t.Object({
    channelIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    multiplexIds: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
  }),
  DescribeScheduleParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeScheduleQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateScheduleParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  BatchUpdateScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateScheduleBody: t.Object({
    creates: t.Optional(
      t.Object(
        { ScheduleActions: t.Optional(t.Intersect([ListOfScheduleActionSchema, t.Unknown()])) },
        {
          description:
            'A list of schedule actions to create (in a request) or that have been created (in a response).',
        },
      ),
    ),
    deletes: t.Optional(
      t.Object(
        { ActionNames: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
        { description: 'A list of schedule actions to delete.' },
      ),
    ),
  }),
  DeleteScheduleParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelInputDeviceTransferParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  CancelInputDeviceTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ClaimDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ClaimDeviceBody: t.Object({
    id: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
  }),
  ListChannelsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChannelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChannelBody: t.Object({
    cdiInputSpecification: t.Optional(
      t.Object(
        { Resolution: t.Optional(t.Intersect([CdiInputResolutionSchema, t.Unknown()])) },
        { description: 'Placeholder documentation for CdiInputSpecification' },
      ),
    ),
    channelClass: t.Optional(
      t.UnionEnum(['STANDARD', 'SINGLE_PIPELINE'], {
        description:
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        default: undefined,
      }),
    ),
    destinations: t.Optional(
      t.Array(OutputDestinationSchema, {
        description: 'Placeholder documentation for __listOfOutputDestination',
      }),
    ),
    encoderSettings: t.Optional(
      t.Object(
        {
          AudioDescriptions: t.Optional(t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()])),
          AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
          AvailConfiguration: t.Optional(t.Intersect([AvailConfigurationSchema, t.Unknown()])),
          BlackoutSlate: t.Optional(t.Intersect([BlackoutSlateSchema, t.Unknown()])),
          CaptionDescriptions: t.Optional(
            t.Intersect([ListOfCaptionDescriptionSchema, t.Unknown()]),
          ),
          FeatureActivations: t.Optional(t.Intersect([FeatureActivationsSchema, t.Unknown()])),
          GlobalConfiguration: t.Optional(t.Intersect([GlobalConfigurationSchema, t.Unknown()])),
          MotionGraphicsConfiguration: t.Optional(
            t.Intersect([MotionGraphicsConfigurationSchema, t.Unknown()]),
          ),
          NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
          OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
          TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
          VideoDescriptions: t.Optional(t.Intersect([ListOfVideoDescriptionSchema, t.Unknown()])),
        },
        { description: 'Encoder Settings' },
      ),
    ),
    inputAttachments: t.Optional(
      t.Array(InputAttachmentSchema, {
        description: 'Placeholder documentation for __listOfInputAttachment',
      }),
    ),
    inputSpecification: t.Optional(
      t.Object(
        {
          Codec: t.Optional(t.Intersect([InputCodecSchema, t.Unknown()])),
          MaximumBitrate: t.Optional(t.Intersect([InputMaximumBitrateSchema, t.Unknown()])),
          Resolution: t.Optional(t.Intersect([InputResolutionSchema, t.Unknown()])),
        },
        { description: 'Placeholder documentation for InputSpecification' },
      ),
    ),
    logLevel: t.Optional(
      t.UnionEnum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'], {
        description: 'The log level the user wants for their channel.',
        default: undefined,
      }),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
          MaintenanceStartTime: t.Optional(
            t.Intersect([StringPattern010920300Schema, t.Unknown()]),
          ),
        },
        { description: 'Placeholder documentation for MaintenanceCreateSettings' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    requestId: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    reserved: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    roleArn: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
    vpc: t.Optional(
      t.Object(
        {
          PublicAddressAllocationIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          SubnetIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        },
        {
          description:
            'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
        },
      ),
    ),
  }),
  ListInputsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInputsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInputBody: t.Object({
    destinations: t.Optional(
      t.Array(InputDestinationRequestSchema, {
        description: 'Placeholder documentation for __listOfInputDestinationRequest',
      }),
    ),
    inputDevices: t.Optional(
      t.Array(InputDeviceSettingsSchema, {
        description: 'Placeholder documentation for __listOfInputDeviceSettings',
      }),
    ),
    inputSecurityGroups: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    mediaConnectFlows: t.Optional(
      t.Array(MediaConnectFlowRequestSchema, {
        description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
      }),
    ),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    requestId: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    roleArn: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    sources: t.Optional(
      t.Array(InputSourceRequestSchema, {
        description: 'Placeholder documentation for __listOfInputSourceRequest',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'UDP_PUSH',
          'RTP_PUSH',
          'RTMP_PUSH',
          'RTMP_PULL',
          'URL_PULL',
          'MP4_FILE',
          'MEDIACONNECT',
          'INPUT_DEVICE',
          'AWS_CDI',
          'TS_FILE',
        ],
        {
          description: 'The different types of inputs that AWS Elemental MediaLive supports.',
          default: undefined,
        },
      ),
    ),
    vpc: t.Optional(
      t.Object(
        {
          SecurityGroupIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          SubnetIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        },
        {
          description:
            'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
        },
      ),
    ),
  }),
  ListInputSecurityGroupsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInputSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInputSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInputSecurityGroupBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
    whitelistRules: t.Optional(
      t.Array(InputWhitelistRuleCidrSchema, {
        description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
      }),
    ),
  }),
  ListMultiplexesQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMultiplexesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMultiplexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMultiplexBody: t.Object({
    availabilityZones: t.Array(StringSchema, {
      description: 'Placeholder documentation for __listOf__string',
    }),
    multiplexSettings: t.Object(
      {
        MaximumVideoBufferDelayMilliseconds: t.Optional(
          t.Intersect([IntegerMin800Max3000Schema, t.Unknown()]),
        ),
        TransportStreamBitrate: t.Optional(
          t.Intersect([IntegerMin1000000Max100000000Schema, t.Unknown()]),
        ),
        TransportStreamId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
        TransportStreamReservedBitrate: t.Optional(
          t.Intersect([IntegerMin0Max100000000Schema, t.Unknown()]),
        ),
      },
      { description: 'Contains configuration for a Multiplex event' },
    ),
    name: t.String({ description: 'Placeholder documentation for __string' }),
    requestId: t.String({ description: 'Placeholder documentation for __string' }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
  }),
  ListMultiplexProgramsParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  ListMultiplexProgramsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMultiplexProgramsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMultiplexProgramParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  CreateMultiplexProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMultiplexProgramBody: t.Object({
    multiplexProgramSettings: t.Object(
      {
        PreferredChannelPipeline: t.Optional(
          t.Intersect([PreferredChannelPipelineSchema, t.Unknown()]),
        ),
        ProgramNumber: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
        ServiceDescriptor: t.Optional(
          t.Intersect([MultiplexProgramServiceDescriptorSchema, t.Unknown()]),
        ),
        VideoSettings: t.Optional(t.Intersect([MultiplexVideoSettingsSchema, t.Unknown()])),
      },
      { description: 'Multiplex Program settings configuration.' },
    ),
    programName: t.String({ description: 'Placeholder documentation for __string' }),
    requestId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  CreatePartnerInputParams: t.Object({
    inputId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  CreatePartnerInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePartnerInputBody: t.Object({
    requestId: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
  }),
  ListTagsForResourceParams: t.Object({
    'resource-arn': t.String({ description: 'Placeholder documentation for __string' }),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTagsParams: t.Object({
    'resource-arn': t.String({ description: 'Placeholder documentation for __string' }),
  }),
  CreateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTagsBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
  }),
  DescribeChannelParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelBody: t.Object({
    cdiInputSpecification: t.Optional(
      t.Object(
        { Resolution: t.Optional(t.Intersect([CdiInputResolutionSchema, t.Unknown()])) },
        { description: 'Placeholder documentation for CdiInputSpecification' },
      ),
    ),
    destinations: t.Optional(
      t.Array(OutputDestinationSchema, {
        description: 'Placeholder documentation for __listOfOutputDestination',
      }),
    ),
    encoderSettings: t.Optional(
      t.Object(
        {
          AudioDescriptions: t.Optional(t.Intersect([ListOfAudioDescriptionSchema, t.Unknown()])),
          AvailBlanking: t.Optional(t.Intersect([AvailBlankingSchema, t.Unknown()])),
          AvailConfiguration: t.Optional(t.Intersect([AvailConfigurationSchema, t.Unknown()])),
          BlackoutSlate: t.Optional(t.Intersect([BlackoutSlateSchema, t.Unknown()])),
          CaptionDescriptions: t.Optional(
            t.Intersect([ListOfCaptionDescriptionSchema, t.Unknown()]),
          ),
          FeatureActivations: t.Optional(t.Intersect([FeatureActivationsSchema, t.Unknown()])),
          GlobalConfiguration: t.Optional(t.Intersect([GlobalConfigurationSchema, t.Unknown()])),
          MotionGraphicsConfiguration: t.Optional(
            t.Intersect([MotionGraphicsConfigurationSchema, t.Unknown()]),
          ),
          NielsenConfiguration: t.Optional(t.Intersect([NielsenConfigurationSchema, t.Unknown()])),
          OutputGroups: t.Optional(t.Intersect([ListOfOutputGroupSchema, t.Unknown()])),
          TimecodeConfig: t.Optional(t.Intersect([TimecodeConfigSchema, t.Unknown()])),
          VideoDescriptions: t.Optional(t.Intersect([ListOfVideoDescriptionSchema, t.Unknown()])),
        },
        { description: 'Encoder Settings' },
      ),
    ),
    inputAttachments: t.Optional(
      t.Array(InputAttachmentSchema, {
        description: 'Placeholder documentation for __listOfInputAttachment',
      }),
    ),
    inputSpecification: t.Optional(
      t.Object(
        {
          Codec: t.Optional(t.Intersect([InputCodecSchema, t.Unknown()])),
          MaximumBitrate: t.Optional(t.Intersect([InputMaximumBitrateSchema, t.Unknown()])),
          Resolution: t.Optional(t.Intersect([InputResolutionSchema, t.Unknown()])),
        },
        { description: 'Placeholder documentation for InputSpecification' },
      ),
    ),
    logLevel: t.Optional(
      t.UnionEnum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'], {
        description: 'The log level the user wants for their channel.',
        default: undefined,
      }),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
          MaintenanceScheduledDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          MaintenanceStartTime: t.Optional(
            t.Intersect([StringPattern010920300Schema, t.Unknown()]),
          ),
        },
        { description: 'Placeholder documentation for MaintenanceUpdateSettings' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    roleArn: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
  }),
  DeleteChannelParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeInputParams: t.Object({
    inputId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputParams: t.Object({
    inputId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputBody: t.Object({
    destinations: t.Optional(
      t.Array(InputDestinationRequestSchema, {
        description: 'Placeholder documentation for __listOfInputDestinationRequest',
      }),
    ),
    inputDevices: t.Optional(
      t.Array(InputDeviceRequestSchema, {
        description: 'Placeholder documentation for __listOfInputDeviceRequest',
      }),
    ),
    inputSecurityGroups: t.Optional(
      t.Array(StringSchema, { description: 'Placeholder documentation for __listOf__string' }),
    ),
    mediaConnectFlows: t.Optional(
      t.Array(MediaConnectFlowRequestSchema, {
        description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
      }),
    ),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    roleArn: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    sources: t.Optional(
      t.Array(InputSourceRequestSchema, {
        description: 'Placeholder documentation for __listOfInputSourceRequest',
      }),
    ),
  }),
  DeleteInputParams: t.Object({
    inputId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeInputSecurityGroupParams: t.Object({
    inputSecurityGroupId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeInputSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputSecurityGroupParams: t.Object({
    inputSecurityGroupId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateInputSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputSecurityGroupBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
    whitelistRules: t.Optional(
      t.Array(InputWhitelistRuleCidrSchema, {
        description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
      }),
    ),
  }),
  DeleteInputSecurityGroupParams: t.Object({
    inputSecurityGroupId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteInputSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMultiplexParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeMultiplexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMultiplexParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateMultiplexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMultiplexBody: t.Object({
    multiplexSettings: t.Optional(
      t.Object(
        {
          MaximumVideoBufferDelayMilliseconds: t.Optional(
            t.Intersect([IntegerMin800Max3000Schema, t.Unknown()]),
          ),
          TransportStreamBitrate: t.Optional(
            t.Intersect([IntegerMin1000000Max100000000Schema, t.Unknown()]),
          ),
          TransportStreamId: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
          TransportStreamReservedBitrate: t.Optional(
            t.Intersect([IntegerMin0Max100000000Schema, t.Unknown()]),
          ),
        },
        { description: 'Contains configuration for a Multiplex event' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
  }),
  DeleteMultiplexParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteMultiplexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMultiplexProgramParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
    programName: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeMultiplexProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMultiplexProgramParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
    programName: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateMultiplexProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMultiplexProgramBody: t.Object({
    multiplexProgramSettings: t.Optional(
      t.Object(
        {
          PreferredChannelPipeline: t.Optional(
            t.Intersect([PreferredChannelPipelineSchema, t.Unknown()]),
          ),
          ProgramNumber: t.Optional(t.Intersect([IntegerMin0Max65535Schema, t.Unknown()])),
          ServiceDescriptor: t.Optional(
            t.Intersect([MultiplexProgramServiceDescriptorSchema, t.Unknown()]),
          ),
          VideoSettings: t.Optional(t.Intersect([MultiplexVideoSettingsSchema, t.Unknown()])),
        },
        { description: 'Multiplex Program settings configuration.' },
      ),
    ),
  }),
  DeleteMultiplexProgramParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
    programName: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteMultiplexProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeReservationParams: t.Object({
    reservationId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReservationParams: t.Object({
    reservationId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReservationBody: t.Object({
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    renewalSettings: t.Optional(
      t.Object(
        {
          AutomaticRenewal: t.Optional(
            t.Intersect([ReservationAutomaticRenewalSchema, t.Unknown()]),
          ),
          RenewalCount: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
        },
        { description: 'The Renewal settings for Reservations' },
      ),
    ),
  }),
  DeleteReservationParams: t.Object({
    reservationId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DeleteReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeInputDeviceParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeInputDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputDeviceParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateInputDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputDeviceBody: t.Object({
    hdDeviceSettings: t.Optional(
      t.Object(
        {
          ConfiguredInput: t.Optional(t.Intersect([InputDeviceConfiguredInputSchema, t.Unknown()])),
          MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          LatencyMs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Configurable settings for the input device.' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    uhdDeviceSettings: t.Optional(
      t.Object(
        {
          ConfiguredInput: t.Optional(t.Intersect([InputDeviceConfiguredInputSchema, t.Unknown()])),
          MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          LatencyMs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Configurable settings for the input device.' },
      ),
    ),
  }),
  DescribeInputDeviceThumbnailParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeInputDeviceThumbnailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    accept: t.Literal('image/jpeg', {
      description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
    }),
  }),
  DescribeOfferingParams: t.Object({
    offeringId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  DescribeOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInputDeviceTransfersQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    transferType: t.String({ description: 'Placeholder documentation for __string' }),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInputDeviceTransfersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInputDevicesQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInputDevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListOfferingsQuery: t.Object({
    channelClass: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    channelConfiguration: t.Optional(
      t.String({ description: 'Placeholder documentation for __string' }),
    ),
    codec: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    duration: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    maximumBitrate: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    maximumFramerate: t.Optional(
      t.String({ description: 'Placeholder documentation for __string' }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    resolution: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    resourceType: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    specialFeature: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    videoQuality: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListReservationsQuery: t.Object({
    channelClass: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    codec: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Placeholder documentation for MaxResults',
      }),
    ),
    maximumBitrate: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    maximumFramerate: t.Optional(
      t.String({ description: 'Placeholder documentation for __string' }),
    ),
    nextToken: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    resolution: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    resourceType: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    specialFeature: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    videoQuality: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListReservationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseOfferingParams: t.Object({
    offeringId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  PurchaseOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseOfferingBody: t.Object({
    count: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Placeholder documentation for __integerMin1',
    }),
    name: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    renewalSettings: t.Optional(
      t.Object(
        {
          AutomaticRenewal: t.Optional(
            t.Intersect([ReservationAutomaticRenewalSchema, t.Unknown()]),
          ),
          RenewalCount: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
        },
        { description: 'The Renewal settings for Reservations' },
      ),
    ),
    requestId: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    start: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Placeholder documentation for Tags' }),
    ),
  }),
  RebootInputDeviceParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  RebootInputDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RebootInputDeviceBody: t.Object({
    force: t.Optional(
      t.UnionEnum(['NO', 'YES'], {
        description: 'Whether or not to force reboot the input device.',
        default: undefined,
      }),
    ),
  }),
  RejectInputDeviceTransferParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  RejectInputDeviceTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartChannelParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  StartChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartInputDeviceMaintenanceWindowParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  StartInputDeviceMaintenanceWindowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMultiplexParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  StartMultiplexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopChannelParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  StopChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopMultiplexParams: t.Object({
    multiplexId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  StopMultiplexHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TransferInputDeviceParams: t.Object({
    inputDeviceId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  TransferInputDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TransferInputDeviceBody: t.Object({
    targetCustomerId: t.Optional(
      t.String({ description: 'Placeholder documentation for __string' }),
    ),
    targetRegion: t.Optional(t.String({ description: 'Placeholder documentation for __string' })),
    transferMessage: t.Optional(
      t.String({ description: 'Placeholder documentation for __string' }),
    ),
  }),
  UpdateChannelClassParams: t.Object({
    channelId: t.String({ description: 'Placeholder documentation for __string' }),
  }),
  UpdateChannelClassHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelClassBody: t.Object({
    channelClass: t.UnionEnum(['STANDARD', 'SINGLE_PIPELINE'], {
      description:
        'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      default: undefined,
    }),
    destinations: t.Optional(
      t.Array(OutputDestinationSchema, {
        description: 'Placeholder documentation for __listOfOutputDestination',
      }),
    ),
  }),
} as const

export type ProdModel = { [k in keyof typeof ProdModel]: UnwrapSchema<(typeof ProdModel)[k]> }
