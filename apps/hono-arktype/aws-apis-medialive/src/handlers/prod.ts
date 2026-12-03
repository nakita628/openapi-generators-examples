import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  ListOfScheduleActionSchema,
  ListOfStringSchema,
  CdiInputResolutionSchema,
  OutputDestinationSchema,
  ListOfAudioDescriptionSchema,
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BlackoutSlateSchema,
  ListOfCaptionDescriptionSchema,
  FeatureActivationsSchema,
  GlobalConfigurationSchema,
  MotionGraphicsConfigurationSchema,
  NielsenConfigurationSchema,
  ListOfOutputGroupSchema,
  TimecodeConfigSchema,
  ListOfVideoDescriptionSchema,
  InputAttachmentSchema,
  InputCodecSchema,
  InputMaximumBitrateSchema,
  InputResolutionSchema,
  MaintenanceDaySchema,
  StringPattern010920300Schema,
  InputDestinationRequestSchema,
  InputDeviceSettingsSchema,
  MediaConnectFlowRequestSchema,
  InputSourceRequestSchema,
  InputWhitelistRuleCidrSchema,
  IntegerMin800Max3000Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin0Max100000000Schema,
  PreferredChannelPipelineSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  ReservationAutomaticRenewalSchema,
  IntegerMin1Schema,
  InputDeviceRequestSchema,
  InputDeviceConfiguredInputSchema,
  IntegerSchema,
} from '../components'

export const prodHandler = new Hono()
  .post(
    '/prod/inputDevices/:inputDeviceId/accept',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/delete',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/start',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/stop',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'channelIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
        'multiplexIds?': type(StringSchema)
          .array()
          .describe('Placeholder documentation for __listOf__string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/cancel',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/claimDevice',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ 'id?': type('string').describe('Placeholder documentation for __string') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputSecurityGroups',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'whitelistRules?': type(InputWhitelistRuleCidrSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/programs',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs/:inputId/partners',
    sValidator(
      'param',
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'requestId?': type('string').describe('Placeholder documentation for __string'),
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/tags/:resource-arn',
    sValidator(
      'param',
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/tags/:resource-arn',
    sValidator(
      'param',
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      type({ inputId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
        'whitelistRules?': type(InputWhitelistRuleCidrSchema)
          .array()
          .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      type({
        inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      type({
        multiplexId: type('string').describe('Placeholder documentation for __string'),
        programName: type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      type({ reservationId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/tags/:resource-arn#tagKeys',
    sValidator(
      'param',
      type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'query',
      type({
        tagKeys: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(StringSchema).array(),
          )
          .describe('Placeholder documentation for __listOf__string'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputDevices/:inputDeviceId',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId/thumbnailData#accept',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        accept: type("'image/jpeg'").describe(
          'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings/:offeringId',
    sValidator(
      'param',
      type({ offeringId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDeviceTransfers#transferType',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        transferType: type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
        'nextToken?': type('string').describe('Placeholder documentation for __string'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings',
    sValidator(
      'query',
      type({
        'channelClass?': type('string').describe('Placeholder documentation for __string'),
        'channelConfiguration?': type('string').describe('Placeholder documentation for __string'),
        'codec?': type('string').describe('Placeholder documentation for __string'),
        'duration?': type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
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
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations',
    sValidator(
      'query',
      type({
        'channelClass?': type('string').describe('Placeholder documentation for __string'),
        'codec?': type('string').describe('Placeholder documentation for __string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Placeholder documentation for MaxResults'),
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
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/offerings/:offeringId/purchase',
    sValidator(
      'param',
      type({ offeringId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reboot',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'force?': type("'NO' | 'YES'").describe('Whether or not to force reboot the input device.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reject',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/start',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/startInputDeviceMaintenanceWindow',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/start',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/stop',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/stop',
    sValidator(
      'param',
      type({ multiplexId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/transfer',
    sValidator(
      'param',
      type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'targetCustomerId?': type('string').describe('Placeholder documentation for __string'),
        'targetRegion?': type('string').describe('Placeholder documentation for __string'),
        'transferMessage?': type('string').describe('Placeholder documentation for __string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/channelClass',
    sValidator(
      'param',
      type({ channelId: type('string').describe('Placeholder documentation for __string') }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        channelClass: type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
          'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        ),
        'destinations?': type(OutputDestinationSchema)
          .array()
          .describe('Placeholder documentation for __listOfOutputDestination'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
