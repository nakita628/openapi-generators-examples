import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/delete',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        inputIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        inputSecurityGroupIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/start',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/stop',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        creates: z
          .object({
            ScheduleActions: z
              .intersection(
                ListOfScheduleActionSchema,
                z.any().meta({ description: 'A list of schedule actions to create.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A list of schedule actions to create (in a request) or that have been created (in a response).',
          })
          .exactOptional(),
        deletes: z
          .object({
            ActionNames: z
              .intersection(
                ListOfStringSchema,
                z.any().meta({ description: 'A list of schedule actions to delete.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A list of schedule actions to delete.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/cancel',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/claimDevice',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        cdiInputSpecification: z
          .object({
            Resolution: z
              .intersection(
                CdiInputResolutionSchema,
                z.any().meta({ description: 'Maximum CDI input resolution' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
          .exactOptional(),
        channelClass: z
          .enum(['STANDARD', 'SINGLE_PIPELINE'])
          .meta({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          })
          .exactOptional(),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
        encoderSettings: z
          .object({
            AudioDescriptions: z
              .intersection(ListOfAudioDescriptionSchema, z.any())
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z.any().meta({ description: 'Settings for ad avail blanking.' }),
              )
              .exactOptional(),
            AvailConfiguration: z
              .intersection(
                AvailConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
              )
              .exactOptional(),
            BlackoutSlate: z
              .intersection(
                BlackoutSlateSchema,
                z.any().meta({ description: 'Settings for blackout slate.' }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionSchema,
                z.any().meta({ description: 'Settings for caption decriptions' }),
              )
              .exactOptional(),
            FeatureActivations: z
              .intersection(
                FeatureActivationsSchema,
                z.any().meta({ description: 'Feature Activations' }),
              )
              .exactOptional(),
            GlobalConfiguration: z
              .intersection(
                GlobalConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
              )
              .exactOptional(),
            MotionGraphicsConfiguration: z
              .intersection(
                MotionGraphicsConfigurationSchema,
                z.any().meta({ description: 'Settings for motion graphics.' }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z.any().meta({ description: 'Nielsen configuration settings.' }),
              )
              .exactOptional(),
            OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
              )
              .exactOptional(),
            VideoDescriptions: z
              .intersection(ListOfVideoDescriptionSchema, z.any())
              .exactOptional(),
          })
          .meta({ description: 'Encoder Settings' })
          .exactOptional(),
        inputAttachments: z
          .array(InputAttachmentSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
          .exactOptional(),
        inputSpecification: z
          .object({
            Codec: z
              .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
              .exactOptional(),
            MaximumBitrate: z
              .intersection(
                InputMaximumBitrateSchema,
                z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
              )
              .exactOptional(),
            Resolution: z
              .intersection(
                InputResolutionSchema,
                z.any().meta({ description: 'Input resolution, categorized coarsely' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for InputSpecification' })
          .exactOptional(),
        logLevel: z
          .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
          .meta({ description: 'The log level the user wants for their channel.' })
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
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
            MaintenanceStartTime: z
              .intersection(
                StringPattern010920300Schema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for MaintenanceCreateSettings' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        reserved: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        vpc: z
          .object({
            PublicAddressAllocationIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                  }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                  }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        destinations: z
          .array(InputDestinationRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
          .exactOptional(),
        inputDevices: z
          .array(InputDeviceSettingsSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDeviceSettings' })
          .exactOptional(),
        inputSecurityGroups: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        mediaConnectFlows: z
          .array(MediaConnectFlowRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        sources: z
          .array(InputSourceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({
            description: 'The different types of inputs that AWS Elemental MediaLive supports.',
          })
          .exactOptional(),
        vpc: z
          .object({
            SecurityGroupIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                  }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputSecurityGroups',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        whitelistRules: z
          .array(InputWhitelistRuleCidrSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        availabilityZones: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' }),
        multiplexSettings: z
          .object({
            MaximumVideoBufferDelayMilliseconds: z
              .intersection(
                IntegerMin800Max3000Schema,
                z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
              )
              .exactOptional(),
            TransportStreamBitrate: z
              .intersection(
                IntegerMin1000000Max100000000Schema,
                z.any().meta({ description: 'Transport stream bit rate.' }),
              )
              .exactOptional(),
            TransportStreamId: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Transport stream ID.' }),
              )
              .exactOptional(),
            TransportStreamReservedBitrate: z
              .intersection(
                IntegerMin0Max100000000Schema,
                z.any().meta({ description: 'Transport stream reserved bit rate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration for a Multiplex event' }),
        name: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/programs',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        multiplexProgramSettings: z
          .object({
            PreferredChannelPipeline: z
              .intersection(
                PreferredChannelPipelineSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
              )
              .exactOptional(),
            ProgramNumber: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Unique program number.' }),
              )
              .exactOptional(),
            ServiceDescriptor: z
              .intersection(
                MultiplexProgramServiceDescriptorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
              )
              .exactOptional(),
            VideoSettings: z
              .intersection(
                MultiplexVideoSettingsSchema,
                z.any().meta({ description: 'Program video settings configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Multiplex Program settings configuration.' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs/:inputId/partners',
    sValidator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/tags/:resource-arn',
    sValidator(
      'param',
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/tags/:resource-arn',
    sValidator(
      'param',
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        cdiInputSpecification: z
          .object({
            Resolution: z
              .intersection(
                CdiInputResolutionSchema,
                z.any().meta({ description: 'Maximum CDI input resolution' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
          .exactOptional(),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
        encoderSettings: z
          .object({
            AudioDescriptions: z
              .intersection(ListOfAudioDescriptionSchema, z.any())
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z.any().meta({ description: 'Settings for ad avail blanking.' }),
              )
              .exactOptional(),
            AvailConfiguration: z
              .intersection(
                AvailConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
              )
              .exactOptional(),
            BlackoutSlate: z
              .intersection(
                BlackoutSlateSchema,
                z.any().meta({ description: 'Settings for blackout slate.' }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionSchema,
                z.any().meta({ description: 'Settings for caption decriptions' }),
              )
              .exactOptional(),
            FeatureActivations: z
              .intersection(
                FeatureActivationsSchema,
                z.any().meta({ description: 'Feature Activations' }),
              )
              .exactOptional(),
            GlobalConfiguration: z
              .intersection(
                GlobalConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
              )
              .exactOptional(),
            MotionGraphicsConfiguration: z
              .intersection(
                MotionGraphicsConfigurationSchema,
                z.any().meta({ description: 'Settings for motion graphics.' }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z.any().meta({ description: 'Nielsen configuration settings.' }),
              )
              .exactOptional(),
            OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
              )
              .exactOptional(),
            VideoDescriptions: z
              .intersection(ListOfVideoDescriptionSchema, z.any())
              .exactOptional(),
          })
          .meta({ description: 'Encoder Settings' })
          .exactOptional(),
        inputAttachments: z
          .array(InputAttachmentSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
          .exactOptional(),
        inputSpecification: z
          .object({
            Codec: z
              .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
              .exactOptional(),
            MaximumBitrate: z
              .intersection(
                InputMaximumBitrateSchema,
                z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
              )
              .exactOptional(),
            Resolution: z
              .intersection(
                InputResolutionSchema,
                z.any().meta({ description: 'Input resolution, categorized coarsely' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for InputSpecification' })
          .exactOptional(),
        logLevel: z
          .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
          .meta({ description: 'The log level the user wants for their channel.' })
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
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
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
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                  }),
              )
              .exactOptional(),
            MaintenanceStartTime: z
              .intersection(
                StringPattern010920300Schema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for MaintenanceUpdateSettings' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        destinations: z
          .array(InputDestinationRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
          .exactOptional(),
        inputDevices: z
          .array(InputDeviceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDeviceRequest' })
          .exactOptional(),
        inputSecurityGroups: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        mediaConnectFlows: z
          .array(MediaConnectFlowRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        sources: z
          .array(InputSourceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        whitelistRules: z
          .array(InputWhitelistRuleCidrSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        multiplexSettings: z
          .object({
            MaximumVideoBufferDelayMilliseconds: z
              .intersection(
                IntegerMin800Max3000Schema,
                z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
              )
              .exactOptional(),
            TransportStreamBitrate: z
              .intersection(
                IntegerMin1000000Max100000000Schema,
                z.any().meta({ description: 'Transport stream bit rate.' }),
              )
              .exactOptional(),
            TransportStreamId: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Transport stream ID.' }),
              )
              .exactOptional(),
            TransportStreamReservedBitrate: z
              .intersection(
                IntegerMin0Max100000000Schema,
                z.any().meta({ description: 'Transport stream reserved bit rate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration for a Multiplex event' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        multiplexProgramSettings: z
          .object({
            PreferredChannelPipeline: z
              .intersection(
                PreferredChannelPipelineSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
              )
              .exactOptional(),
            ProgramNumber: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Unique program number.' }),
              )
              .exactOptional(),
            ServiceDescriptor: z
              .intersection(
                MultiplexProgramServiceDescriptorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
              )
              .exactOptional(),
            VideoSettings: z
              .intersection(
                MultiplexVideoSettingsSchema,
                z.any().meta({ description: 'Program video settings configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Multiplex Program settings configuration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        renewalSettings: z
          .object({
            AutomaticRenewal: z
              .intersection(
                ReservationAutomaticRenewalSchema,
                z.any().meta({ description: 'Automatic renewal status for the reservation' }),
              )
              .exactOptional(),
            RenewalCount: z
              .intersection(
                IntegerMin1Schema,
                z.any().meta({ description: 'Count for the reservation renewal' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Renewal settings for Reservations' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/tags/:resource-arn#tagKeys',
    sValidator(
      'param',
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        tagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .meta({ description: 'Placeholder documentation for __listOf__string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputDevices/:inputDeviceId',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        hdDeviceSettings: z
          .object({
            ConfiguredInput: z
              .intersection(
                InputDeviceConfiguredInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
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
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
              )
              .exactOptional(),
            LatencyMs: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configurable settings for the input device.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        uhdDeviceSettings: z
          .object({
            ConfiguredInput: z
              .intersection(
                InputDeviceConfiguredInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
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
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
              )
              .exactOptional(),
            LatencyMs: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configurable settings for the input device.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId/thumbnailData#accept',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        accept: z
          .literal('image/jpeg')
          .meta({
            description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings/:offeringId',
    sValidator(
      'param',
      z.object({
        offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDeviceTransfers#transferType',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        transferType: z.string().meta({ description: 'Placeholder documentation for __string' }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings',
    sValidator(
      'query',
      z.object({
        channelClass: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        channelConfiguration: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        codec: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        maximumBitrate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maximumFramerate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resolution: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        specialFeature: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        videoQuality: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations',
    sValidator(
      'query',
      z.object({
        channelClass: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        codec: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        maximumBitrate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maximumFramerate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resolution: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        specialFeature: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        videoQuality: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/offerings/:offeringId/purchase',
    sValidator(
      'param',
      z.object({
        offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        count: z.int().min(1).meta({ description: 'Placeholder documentation for __integerMin1' }),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        renewalSettings: z
          .object({
            AutomaticRenewal: z
              .intersection(
                ReservationAutomaticRenewalSchema,
                z.any().meta({ description: 'Automatic renewal status for the reservation' }),
              )
              .exactOptional(),
            RenewalCount: z
              .intersection(
                IntegerMin1Schema,
                z.any().meta({ description: 'Count for the reservation renewal' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Renewal settings for Reservations' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        start: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reboot',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        force: z
          .enum(['NO', 'YES'])
          .meta({ description: 'Whether or not to force reboot the input device.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reject',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/start',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/startInputDeviceMaintenanceWindow',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/start',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/stop',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/stop',
    sValidator(
      'param',
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/transfer',
    sValidator(
      'param',
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        targetCustomerId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        targetRegion: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        transferMessage: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/channelClass',
    sValidator(
      'param',
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        channelClass: z
          .enum(['STANDARD', 'SINGLE_PIPELINE'])
          .meta({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          }),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
