import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptInputDeviceTransferResponseSchema,
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BatchDeleteResponseSchema,
  BatchStartResponseSchema,
  BatchStopResponseSchema,
  BatchUpdateScheduleResponseSchema,
  BlackoutSlateSchema,
  CancelInputDeviceTransferResponseSchema,
  CdiInputResolutionSchema,
  ClaimDeviceResponseSchema,
  CreateChannelResponseSchema,
  CreateInputResponseSchema,
  CreateInputSecurityGroupResponseSchema,
  CreateMultiplexProgramResponseSchema,
  CreateMultiplexResponseSchema,
  CreatePartnerInputResponseSchema,
  DeleteChannelResponseSchema,
  DeleteInputResponseSchema,
  DeleteInputSecurityGroupResponseSchema,
  DeleteMultiplexProgramResponseSchema,
  DeleteMultiplexResponseSchema,
  DeleteReservationResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeChannelResponseSchema,
  DescribeInputDeviceResponseSchema,
  DescribeInputDeviceThumbnailResponseSchema,
  DescribeInputResponseSchema,
  DescribeInputSecurityGroupResponseSchema,
  DescribeMultiplexProgramResponseSchema,
  DescribeMultiplexResponseSchema,
  DescribeOfferingResponseSchema,
  DescribeReservationResponseSchema,
  DescribeScheduleResponseSchema,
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
  IntegerMin0Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin1Schema,
  IntegerMin800Max3000Schema,
  IntegerSchema,
  ListChannelsResponseSchema,
  ListInputDeviceTransfersResponseSchema,
  ListInputDevicesResponseSchema,
  ListInputSecurityGroupsResponseSchema,
  ListInputsResponseSchema,
  ListMultiplexProgramsResponseSchema,
  ListMultiplexesResponseSchema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionSchema,
  ListOfOutputGroupSchema,
  ListOfScheduleActionSchema,
  ListOfStringSchema,
  ListOfVideoDescriptionSchema,
  ListOfferingsResponseSchema,
  ListReservationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MaintenanceDaySchema,
  MediaConnectFlowRequestSchema,
  MotionGraphicsConfigurationSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  NielsenConfigurationSchema,
  OutputDestinationSchema,
  PreferredChannelPipelineSchema,
  PurchaseOfferingResponseSchema,
  RebootInputDeviceResponseSchema,
  RejectInputDeviceTransferResponseSchema,
  ReservationAutomaticRenewalSchema,
  StartChannelResponseSchema,
  StartInputDeviceMaintenanceWindowResponseSchema,
  StartMultiplexResponseSchema,
  StopChannelResponseSchema,
  StopMultiplexResponseSchema,
  StringPattern010920300Schema,
  StringSchema,
  TimecodeConfigSchema,
  TransferInputDeviceResponseSchema,
  UpdateChannelClassResponseSchema,
  UpdateChannelResponseSchema,
  UpdateInputDeviceResponseSchema,
  UpdateInputResponseSchema,
  UpdateInputSecurityGroupResponseSchema,
  UpdateMultiplexProgramResponseSchema,
  UpdateMultiplexResponseSchema,
  UpdateReservationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const prodRouter = t.router({
  postProdInputDevicesInputDeviceIdAccept: t.procedure
    .input(
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(AcceptInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchDelete: t.procedure
    .input(
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'inputIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'inputSecurityGroupIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
      }),
    )
    .output(BatchDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStart: t.procedure
    .input(
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
      }),
    )
    .output(BatchStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStop: t.procedure
    .input(
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
      }),
    )
    .output(BatchStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelIdSchedule: t.procedure
    .input(
      type({
        channelId: type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdSchedule: t.procedure
    .input(
      type({
        channelId: type('string').describe('Placeholder documentation for __string'),
        'creates?': type({
          'ScheduleActions?': type(ListOfScheduleActionSchema).and(
            type('unknown').describe('A list of schedule actions to create.'),
          ),
        }).describe(
          'A list of schedule actions to create (in a request) or that have been created (in a response).',
        ),
        'deletes?': type({
          'ActionNames?': type(ListOfStringSchema).and(
            type('unknown').describe('A list of schedule actions to delete.'),
          ),
        }).describe('A list of schedule actions to delete.'),
      }),
    )
    .output(BatchUpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelIdSchedule: t.procedure
    .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdCancel: t.procedure
    .input(
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(CancelInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdClaimDevice: t.procedure
    .input(type({ 'id?': type('string').describe('Placeholder documentation for __string') }))
    .output(ClaimDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannels: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannels: t.procedure
    .input(
      type({
        'cdiInputSpecification?': type({
          'Resolution?': type(CdiInputResolutionSchema).and(
            type('unknown').describe('Maximum CDI input resolution'),
          ),
        }).describe('Placeholder documentation for CdiInputSpecification'),
        'channelClass?': type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        ),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
        'encoderSettings?': type({
          'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
          'AvailBlanking?': type(AvailBlankingSchema).and(
            type('unknown').describe('Settings for ad avail blanking.'),
          ),
          'AvailConfiguration?': type(AvailConfigurationSchema).and(
            type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
          ),
          'BlackoutSlate?': type(BlackoutSlateSchema).and(
            type('unknown').describe('Settings for blackout slate.'),
          ),
          'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
            type('unknown').describe('Settings for caption decriptions'),
          ),
          'FeatureActivations?': type(FeatureActivationsSchema).and(
            type('unknown').describe('Feature Activations'),
          ),
          'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
            type('unknown').describe('Configuration settings that apply to the event as a whole.'),
          ),
          'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
            type('unknown').describe('Settings for motion graphics.'),
          ),
          'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
            type('unknown').describe('Nielsen configuration settings.'),
          ),
          'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
          'TimecodeConfig?': type(TimecodeConfigSchema).and(
            type('unknown').describe(
              'Contains settings used to acquire and adjust timecode information from inputs.',
            ),
          ),
          'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
        }).describe('Encoder Settings'),
        'inputAttachments?': type(InputAttachmentSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputAttachment'),
        'inputSpecification?': type({
          'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
          'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
            type('unknown').describe('Maximum input bitrate, categorized coarsely'),
          ),
          'Resolution?': type(InputResolutionSchema).and(
            type('unknown').describe('Input resolution, categorized coarsely'),
          ),
        }).describe('Placeholder documentation for InputSpecification'),
        'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
          'The log level the user wants for their channel.',
        ),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
            ),
          ),
          'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
            type('unknown').describe(
              'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
            ),
          ),
        }).describe('Placeholder documentation for MaintenanceCreateSettings'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'reserved?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'vpc?': type({
          'PublicAddressAllocationIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
            ),
          ),
          'SecurityGroupIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
            ),
          ),
          'SubnetIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
            ),
          ),
        }).describe(
          'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
        ),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputs: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputs: t.procedure
    .input(
      type({
        'destinations?': type(InputDestinationRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDestinationRequest'),
        'inputDevices?': type(InputDeviceSettingsSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDeviceSettings'),
        'inputSecurityGroups?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
        'sources?': type(InputSourceRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputSourceRequest'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'type?': type(
          "'UDP_PUSH' | 'RTP_PUSH' | 'RTMP_PUSH' | 'RTMP_PULL' | 'URL_PULL' | 'MP4_FILE' | 'MEDIACONNECT' | 'INPUT_DEVICE' | 'AWS_CDI' | 'TS_FILE'",
        ).describe('The different types of inputs that AWS Elemental MediaLive supports.'),
        'vpc?': type({
          'SecurityGroupIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
            ),
          ),
          'SubnetIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
            ),
          ),
        }).describe(
          'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
        ),
      }),
    )
    .output(CreateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroups: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInputSecurityGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputSecurityGroups: t.procedure
    .input(
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'whitelistRules?': type(InputWhitelistRuleCidrSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
      }),
    )
    .output(CreateInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexes: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListMultiplexesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexes: t.procedure
    .input(
      type({
        availabilityZones: type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        multiplexSettings: type({
          'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
            type('unknown').describe('Maximum video buffer delay in milliseconds.'),
          ),
          'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
            type('unknown').describe('Transport stream bit rate.'),
          ),
          'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Transport stream ID.'),
          ),
          'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
            type('unknown').describe('Transport stream reserved bit rate.'),
          ),
        }).describe('Contains configuration for a Multiplex event'),
        name: type('string').describe('Placeholder documentation for __string'),
        requestId: type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      }),
    )
    .output(CreateMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListMultiplexProgramsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        multiplexProgramSettings: type({
          'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
            type('unknown').describe(
              'Indicates which pipeline is preferred by the multiplex for program ingest.',
            ),
          ),
          'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Unique program number.'),
          ),
          'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
            type('unknown').describe(
              'Transport stream service descriptor configuration for the Multiplex program.',
            ),
          ),
          'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
            type('unknown').describe('Program video settings configuration.'),
          ),
        }).describe('Multiplex Program settings configuration.'),
        programName: type('string').describe('Placeholder documentation for __string'),
        requestId: type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(CreateMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputsInputIdPartners: t.procedure
    .input(
      type({
        inputId: type('string').describe('Placeholder documentation for __string'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      }),
    )
    .output(CreatePartnerInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdTagsResourceArn: t.procedure
    .input(
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdTagsResourceArn: t.procedure
    .input(
      type({
        'resource-arn': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelId: t.procedure
    .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelId: t.procedure
    .input(
      type({
        channelId: type('string').describe('Placeholder documentation for __string'),
        'cdiInputSpecification?': type({
          'Resolution?': type(CdiInputResolutionSchema).and(
            type('unknown').describe('Maximum CDI input resolution'),
          ),
        }).describe('Placeholder documentation for CdiInputSpecification'),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
        'encoderSettings?': type({
          'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
          'AvailBlanking?': type(AvailBlankingSchema).and(
            type('unknown').describe('Settings for ad avail blanking.'),
          ),
          'AvailConfiguration?': type(AvailConfigurationSchema).and(
            type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
          ),
          'BlackoutSlate?': type(BlackoutSlateSchema).and(
            type('unknown').describe('Settings for blackout slate.'),
          ),
          'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
            type('unknown').describe('Settings for caption decriptions'),
          ),
          'FeatureActivations?': type(FeatureActivationsSchema).and(
            type('unknown').describe('Feature Activations'),
          ),
          'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
            type('unknown').describe('Configuration settings that apply to the event as a whole.'),
          ),
          'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
            type('unknown').describe('Settings for motion graphics.'),
          ),
          'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
            type('unknown').describe('Nielsen configuration settings.'),
          ),
          'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
          'TimecodeConfig?': type(TimecodeConfigSchema).and(
            type('unknown').describe(
              'Contains settings used to acquire and adjust timecode information from inputs.',
            ),
          ),
          'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
        }).describe('Encoder Settings'),
        'inputAttachments?': type(InputAttachmentSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputAttachment'),
        'inputSpecification?': type({
          'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
          'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
            type('unknown').describe('Maximum input bitrate, categorized coarsely'),
          ),
          'Resolution?': type(InputResolutionSchema).and(
            type('unknown').describe('Input resolution, categorized coarsely'),
          ),
        }).describe('Placeholder documentation for InputSpecification'),
        'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
          'The log level the user wants for their channel.',
        ),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
            ),
          ),
          'MaintenanceScheduledDate?': type(StringSchema).and(
            type('unknown').describe(
              'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
            ),
          ),
          'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
            type('unknown').describe(
              'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
            ),
          ),
        }).describe('Placeholder documentation for MaintenanceUpdateSettings'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelId: t.procedure
    .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputsInputId: t.procedure
    .input(type({ inputId: type('string').describe('Placeholder documentation for __string') }))
    .output(DescribeInputResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputsInputId: t.procedure
    .input(
      type({
        inputId: type('string').describe('Placeholder documentation for __string'),
        'destinations?': type(InputDestinationRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDestinationRequest'),
        'inputDevices?': type(InputDeviceRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputDeviceRequest'),
        'inputSecurityGroups?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'roleArn?': type('string').describe('Placeholder documentation for __string'),
        'sources?': type(InputSourceRequestSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputSourceRequest'),
      }),
    )
    .output(UpdateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputsInputId: t.procedure
    .input(type({ inputId: type('string').describe('Placeholder documentation for __string') }))
    .output(DeleteInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(DescribeInputSecurityGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'whitelistRules?': type(InputWhitelistRuleCidrSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
      }),
    )
    .output(UpdateInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(DeleteInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexId: t.procedure
    .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
    .output(DescribeMultiplexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexId: t.procedure
    .input(
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        'multiplexSettings?': type({
          'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
            type('unknown').describe('Maximum video buffer delay in milliseconds.'),
          ),
          'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
            type('unknown').describe('Transport stream bit rate.'),
          ),
          'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Transport stream ID.'),
          ),
          'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
            type('unknown').describe('Transport stream reserved bit rate.'),
          ),
        }).describe('Contains configuration for a Multiplex event'),
        'name?': type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(UpdateMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexId: t.procedure
    .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
    .output(DeleteMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(DescribeMultiplexProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
        'multiplexProgramSettings?': type({
          'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
            type('unknown').describe(
              'Indicates which pipeline is preferred by the multiplex for program ingest.',
            ),
          ),
          'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
            type('unknown').describe('Unique program number.'),
          ),
          'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
            type('unknown').describe(
              'Transport stream service descriptor configuration for the Multiplex program.',
            ),
          ),
          'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
            type('unknown').describe('Program video settings configuration.'),
          ),
        }).describe('Multiplex Program settings configuration.'),
      }),
    )
    .output(UpdateMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(DeleteMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservationsReservationId: t.procedure
    .input(
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(DescribeReservationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdReservationsReservationId: t.procedure
    .input(
      type({
        reservationId: type('string').describe('Placeholder documentation for __string'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'renewalSettings?': type({
          'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
            type('unknown').describe('Automatic renewal status for the reservation'),
          ),
          'RenewalCount?': type(IntegerMin1Schema).and(
            type('unknown').describe('Count for the reservation renewal'),
          ),
        }).describe('The Renewal settings for Reservations'),
      }),
    )
    .output(UpdateReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdReservationsReservationId: t.procedure
    .input(
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(DeleteReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdTagsResourceArnTagKeys: t.procedure
    .input(
      type({
        'resource-arn': type('string').describe('Placeholder documentation for __string'),
        tagKeys: type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceId: t.procedure
    .input(
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(DescribeInputDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputDevicesInputDeviceId: t.procedure
    .input(
      type({
        inputDeviceId: type('string').describe('Placeholder documentation for __string'),
        'hdDeviceSettings?': type({
          'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
            type('unknown').describe(
              "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
            ),
          ),
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe(
              'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
            ),
          ),
          'LatencyMs?': type(IntegerSchema).and(
            type('unknown').describe(
              "The Link device's buffer size (latency) in milliseconds (ms).",
            ),
          ),
        }).describe('Configurable settings for the input device.'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'uhdDeviceSettings?': type({
          'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
            type('unknown').describe(
              "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
            ),
          ),
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe(
              'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
            ),
          ),
          'LatencyMs?': type(IntegerSchema).and(
            type('unknown').describe(
              "The Link device's buffer size (latency) in milliseconds (ms).",
            ),
          ),
        }).describe('Configurable settings for the input device.'),
      }),
    )
    .output(UpdateInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceIdThumbnailDataAccept: t.procedure
    .input(
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(DescribeInputDeviceThumbnailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferingsOfferingId: t.procedure
    .input(type({ offeringId: type('string').describe('Placeholder documentation for __string') }))
    .output(DescribeOfferingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDeviceTransfersTransferType: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        transferType: type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInputDeviceTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevices: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListInputDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferings: t.procedure
    .input(
      type({
        'channelClass?': type('string').describe('Placeholder documentation for __string'),
        'channelConfiguration?': type('string').describe('Placeholder documentation for __string'),
        'codec?': type('string').describe('Placeholder documentation for __string'),
        'duration?': type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
        'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'resolution?': type('string').describe('Placeholder documentation for __string'),
        'resourceType?': type('string').describe('Placeholder documentation for __string'),
        'specialFeature?': type('string').describe('Placeholder documentation for __string'),
        'videoQuality?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListOfferingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservations: t.procedure
    .input(
      type({
        'channelClass?': type('string').describe('Placeholder documentation for __string'),
        'codec?': type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Placeholder documentation for MaxResults',
        ),
        'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
        'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'resolution?': type('string').describe('Placeholder documentation for __string'),
        'resourceType?': type('string').describe('Placeholder documentation for __string'),
        'specialFeature?': type('string').describe('Placeholder documentation for __string'),
        'videoQuality?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListReservationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdOfferingsOfferingIdPurchase: t.procedure
    .input(
      type({
        offeringId: type('string').describe('Placeholder documentation for __string'),
        count: type('number.integer >= 1').describe('Placeholder documentation for __integerMin1'),
        'name?': type('string').describe('Placeholder documentation for __string'),
        'renewalSettings?': type({
          'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
            type('unknown').describe('Automatic renewal status for the reservation'),
          ),
          'RenewalCount?': type(IntegerMin1Schema).and(
            type('unknown').describe('Count for the reservation renewal'),
          ),
        }).describe('The Renewal settings for Reservations'),
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'start?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      }),
    )
    .output(PurchaseOfferingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReboot: t.procedure
    .input(
      type({
        inputDeviceId: type('string').describe('Placeholder documentation for __string'),
        'force?': type("'NO' | 'YES'").describe('Whether or not to force reboot the input device.'),
      }),
    )
    .output(RebootInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReject: t.procedure
    .input(
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(RejectInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStart: t.procedure
    .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
    .output(StartChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow: t.procedure
    .input(
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    )
    .output(StartInputDeviceMaintenanceWindowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStart: t.procedure
    .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
    .output(StartMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStop: t.procedure
    .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
    .output(StopChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStop: t.procedure
    .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
    .output(StopMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdTransfer: t.procedure
    .input(
      type({
        inputDeviceId: type('string').describe('Placeholder documentation for __string'),
        'targetCustomerId?': type('string').describe('Placeholder documentation for __string'),
        'targetRegion?': type('string').describe('Placeholder documentation for __string'),
        'transferMessage?': type('string').describe('Placeholder documentation for __string'),
      }),
    )
    .output(TransferInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdChannelClass: t.procedure
    .input(
      type({
        channelId: type('string').describe('Placeholder documentation for __string'),
        channelClass: type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        ),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
      }),
    )
    .output(UpdateChannelClassResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
