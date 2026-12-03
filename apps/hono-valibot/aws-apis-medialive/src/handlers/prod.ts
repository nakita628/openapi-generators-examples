import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/delete',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          inputIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          inputSecurityGroupIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/start',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/stop',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          creates: v.pipe(
            v.partial(
              v.object({
                ScheduleActions: v.intersect([
                  ListOfScheduleActionSchema,
                  v.pipe(v.any(), v.description('A list of schedule actions to create.')),
                ]),
              }),
            ),
            v.description(
              'A list of schedule actions to create (in a request) or that have been created (in a response).',
            ),
          ),
          deletes: v.pipe(
            v.partial(
              v.object({
                ActionNames: v.intersect([
                  ListOfStringSchema,
                  v.pipe(v.any(), v.description('A list of schedule actions to delete.')),
                ]),
              }),
            ),
            v.description('A list of schedule actions to delete.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId/schedule',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/cancel',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/claimDevice',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          cdiInputSpecification: v.pipe(
            v.partial(
              v.object({
                Resolution: v.intersect([
                  CdiInputResolutionSchema,
                  v.pipe(v.any(), v.description('Maximum CDI input resolution')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for CdiInputSpecification'),
          ),
          channelClass: v.pipe(
            v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
            v.description(
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
            ),
          ),
          destinations: v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
          encoderSettings: v.pipe(
            v.partial(
              v.object({
                AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
                AvailBlanking: v.intersect([
                  AvailBlankingSchema,
                  v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
                ]),
                AvailConfiguration: v.intersect([
                  AvailConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Event-wide configuration settings for ad avail insertion.'),
                  ),
                ]),
                BlackoutSlate: v.intersect([
                  BlackoutSlateSchema,
                  v.pipe(v.any(), v.description('Settings for blackout slate.')),
                ]),
                CaptionDescriptions: v.intersect([
                  ListOfCaptionDescriptionSchema,
                  v.pipe(v.any(), v.description('Settings for caption decriptions')),
                ]),
                FeatureActivations: v.intersect([
                  FeatureActivationsSchema,
                  v.pipe(v.any(), v.description('Feature Activations')),
                ]),
                GlobalConfiguration: v.intersect([
                  GlobalConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration settings that apply to the event as a whole.'),
                  ),
                ]),
                MotionGraphicsConfiguration: v.intersect([
                  MotionGraphicsConfigurationSchema,
                  v.pipe(v.any(), v.description('Settings for motion graphics.')),
                ]),
                NielsenConfiguration: v.intersect([
                  NielsenConfigurationSchema,
                  v.pipe(v.any(), v.description('Nielsen configuration settings.')),
                ]),
                OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
                TimecodeConfig: v.intersect([
                  TimecodeConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                    ),
                  ),
                ]),
                VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
              }),
            ),
            v.description('Encoder Settings'),
          ),
          inputAttachments: v.pipe(
            v.array(InputAttachmentSchema),
            v.description('Placeholder documentation for __listOfInputAttachment'),
          ),
          inputSpecification: v.pipe(
            v.partial(
              v.object({
                Codec: v.intersect([
                  InputCodecSchema,
                  v.pipe(v.any(), v.description('Input codec')),
                ]),
                MaximumBitrate: v.intersect([
                  InputMaximumBitrateSchema,
                  v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
                ]),
                Resolution: v.intersect([
                  InputResolutionSchema,
                  v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for InputSpecification'),
          ),
          logLevel: v.pipe(
            v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
            v.description('The log level the user wants for their channel.'),
          ),
          maintenance: v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    ),
                  ),
                ]),
                MaintenanceStartTime: v.intersect([
                  StringPattern010920300Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Placeholder documentation for MaintenanceCreateSettings'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          reserved: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          vpc: v.pipe(
            v.partial(
              v.object({
                PublicAddressAllocationIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                    ),
                  ),
                ]),
                SecurityGroupIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                    ),
                  ),
                ]),
                SubnetIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          destinations: v.pipe(
            v.array(InputDestinationRequestSchema),
            v.description('Placeholder documentation for __listOfInputDestinationRequest'),
          ),
          inputDevices: v.pipe(
            v.array(InputDeviceSettingsSchema),
            v.description('Placeholder documentation for __listOfInputDeviceSettings'),
          ),
          inputSecurityGroups: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          mediaConnectFlows: v.pipe(
            v.array(MediaConnectFlowRequestSchema),
            v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          sources: v.pipe(
            v.array(InputSourceRequestSchema),
            v.description('Placeholder documentation for __listOfInputSourceRequest'),
          ),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          type: v.pipe(
            v.picklist([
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
            ]),
            v.description('The different types of inputs that AWS Elemental MediaLive supports.'),
          ),
          vpc: v.pipe(
            v.partial(
              v.object({
                SecurityGroupIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                    ),
                  ),
                ]),
                SubnetIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputSecurityGroups',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          whitelistRules: v.pipe(
            v.array(InputWhitelistRuleCidrSchema),
            v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        availabilityZones: v.pipe(
          v.array(StringSchema),
          v.description('Placeholder documentation for __listOf__string'),
        ),
        multiplexSettings: v.pipe(
          v.partial(
            v.object({
              MaximumVideoBufferDelayMilliseconds: v.intersect([
                IntegerMin800Max3000Schema,
                v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
              ]),
              TransportStreamBitrate: v.intersect([
                IntegerMin1000000Max100000000Schema,
                v.pipe(v.any(), v.description('Transport stream bit rate.')),
              ]),
              TransportStreamId: v.intersect([
                IntegerMin0Max65535Schema,
                v.pipe(v.any(), v.description('Transport stream ID.')),
              ]),
              TransportStreamReservedBitrate: v.intersect([
                IntegerMin0Max100000000Schema,
                v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
              ]),
            }),
          ),
          v.description('Contains configuration for a Multiplex event'),
        ),
        name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/programs',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        multiplexProgramSettings: v.pipe(
          v.partial(
            v.object({
              PreferredChannelPipeline: v.intersect([
                PreferredChannelPipelineSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  ),
                ),
              ]),
              ProgramNumber: v.intersect([
                IntegerMin0Max65535Schema,
                v.pipe(v.any(), v.description('Unique program number.')),
              ]),
              ServiceDescriptor: v.intersect([
                MultiplexProgramServiceDescriptorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Transport stream service descriptor configuration for the Multiplex program.',
                  ),
                ),
              ]),
              VideoSettings: v.intersect([
                MultiplexVideoSettingsSchema,
                v.pipe(v.any(), v.description('Program video settings configuration.')),
              ]),
            }),
          ),
          v.description('Multiplex Program settings configuration.'),
        ),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs/:inputId/partners',
    sValidator(
      'param',
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/tags/:resource-arn',
    sValidator(
      'param',
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/tags/:resource-arn',
    sValidator(
      'param',
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          cdiInputSpecification: v.pipe(
            v.partial(
              v.object({
                Resolution: v.intersect([
                  CdiInputResolutionSchema,
                  v.pipe(v.any(), v.description('Maximum CDI input resolution')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for CdiInputSpecification'),
          ),
          destinations: v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
          encoderSettings: v.pipe(
            v.partial(
              v.object({
                AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
                AvailBlanking: v.intersect([
                  AvailBlankingSchema,
                  v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
                ]),
                AvailConfiguration: v.intersect([
                  AvailConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Event-wide configuration settings for ad avail insertion.'),
                  ),
                ]),
                BlackoutSlate: v.intersect([
                  BlackoutSlateSchema,
                  v.pipe(v.any(), v.description('Settings for blackout slate.')),
                ]),
                CaptionDescriptions: v.intersect([
                  ListOfCaptionDescriptionSchema,
                  v.pipe(v.any(), v.description('Settings for caption decriptions')),
                ]),
                FeatureActivations: v.intersect([
                  FeatureActivationsSchema,
                  v.pipe(v.any(), v.description('Feature Activations')),
                ]),
                GlobalConfiguration: v.intersect([
                  GlobalConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration settings that apply to the event as a whole.'),
                  ),
                ]),
                MotionGraphicsConfiguration: v.intersect([
                  MotionGraphicsConfigurationSchema,
                  v.pipe(v.any(), v.description('Settings for motion graphics.')),
                ]),
                NielsenConfiguration: v.intersect([
                  NielsenConfigurationSchema,
                  v.pipe(v.any(), v.description('Nielsen configuration settings.')),
                ]),
                OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
                TimecodeConfig: v.intersect([
                  TimecodeConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                    ),
                  ),
                ]),
                VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
              }),
            ),
            v.description('Encoder Settings'),
          ),
          inputAttachments: v.pipe(
            v.array(InputAttachmentSchema),
            v.description('Placeholder documentation for __listOfInputAttachment'),
          ),
          inputSpecification: v.pipe(
            v.partial(
              v.object({
                Codec: v.intersect([
                  InputCodecSchema,
                  v.pipe(v.any(), v.description('Input codec')),
                ]),
                MaximumBitrate: v.intersect([
                  InputMaximumBitrateSchema,
                  v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
                ]),
                Resolution: v.intersect([
                  InputResolutionSchema,
                  v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for InputSpecification'),
          ),
          logLevel: v.pipe(
            v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
            v.description('The log level the user wants for their channel.'),
          ),
          maintenance: v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    ),
                  ),
                ]),
                MaintenanceScheduledDate: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                    ),
                  ),
                ]),
                MaintenanceStartTime: v.intersect([
                  StringPattern010920300Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Placeholder documentation for MaintenanceUpdateSettings'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          destinations: v.pipe(
            v.array(InputDestinationRequestSchema),
            v.description('Placeholder documentation for __listOfInputDestinationRequest'),
          ),
          inputDevices: v.pipe(
            v.array(InputDeviceRequestSchema),
            v.description('Placeholder documentation for __listOfInputDeviceRequest'),
          ),
          inputSecurityGroups: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          mediaConnectFlows: v.pipe(
            v.array(MediaConnectFlowRequestSchema),
            v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          sources: v.pipe(
            v.array(InputSourceRequestSchema),
            v.description('Placeholder documentation for __listOfInputSourceRequest'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputs/:inputId',
    sValidator(
      'param',
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          whitelistRules: v.pipe(
            v.array(InputWhitelistRuleCidrSchema),
            v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    sValidator(
      'param',
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          multiplexSettings: v.pipe(
            v.partial(
              v.object({
                MaximumVideoBufferDelayMilliseconds: v.intersect([
                  IntegerMin800Max3000Schema,
                  v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
                ]),
                TransportStreamBitrate: v.intersect([
                  IntegerMin1000000Max100000000Schema,
                  v.pipe(v.any(), v.description('Transport stream bit rate.')),
                ]),
                TransportStreamId: v.intersect([
                  IntegerMin0Max65535Schema,
                  v.pipe(v.any(), v.description('Transport stream ID.')),
                ]),
                TransportStreamReservedBitrate: v.intersect([
                  IntegerMin0Max100000000Schema,
                  v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
                ]),
              }),
            ),
            v.description('Contains configuration for a Multiplex event'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          multiplexProgramSettings: v.pipe(
            v.partial(
              v.object({
                PreferredChannelPipeline: v.intersect([
                  PreferredChannelPipelineSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                    ),
                  ),
                ]),
                ProgramNumber: v.intersect([
                  IntegerMin0Max65535Schema,
                  v.pipe(v.any(), v.description('Unique program number.')),
                ]),
                ServiceDescriptor: v.intersect([
                  MultiplexProgramServiceDescriptorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Transport stream service descriptor configuration for the Multiplex program.',
                    ),
                  ),
                ]),
                VideoSettings: v.intersect([
                  MultiplexVideoSettingsSchema,
                  v.pipe(v.any(), v.description('Program video settings configuration.')),
                ]),
              }),
            ),
            v.description('Multiplex Program settings configuration.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          renewalSettings: v.pipe(
            v.partial(
              v.object({
                AutomaticRenewal: v.intersect([
                  ReservationAutomaticRenewalSchema,
                  v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
                ]),
                RenewalCount: v.intersect([
                  IntegerMin1Schema,
                  v.pipe(v.any(), v.description('Count for the reservation renewal')),
                ]),
              }),
            ),
            v.description('The Renewal settings for Reservations'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/reservations/:reservationId',
    sValidator(
      'param',
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/tags/:resource-arn#tagKeys',
    sValidator(
      'param',
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
          v.description('Placeholder documentation for __listOf__string'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputDevices/:inputDeviceId',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          hdDeviceSettings: v.pipe(
            v.partial(
              v.object({
                ConfiguredInput: v.intersect([
                  InputDeviceConfiguredInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    ),
                  ),
                ]),
                LatencyMs: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
                  ),
                ]),
              }),
            ),
            v.description('Configurable settings for the input device.'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          uhdDeviceSettings: v.pipe(
            v.partial(
              v.object({
                ConfiguredInput: v.intersect([
                  InputDeviceConfiguredInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    ),
                  ),
                ]),
                LatencyMs: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
                  ),
                ]),
              }),
            ),
            v.description('Configurable settings for the input device.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId/thumbnailData#accept',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        accept: v.pipe(
          v.literal('image/jpeg'),
          v.description('The HTTP Accept header. Indicates the requested type fothe thumbnail.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings/:offeringId',
    sValidator(
      'param',
      v.object({
        offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDeviceTransfers#transferType',
    sValidator(
      'query',
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        transferType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings',
    sValidator(
      'query',
      v.partial(
        v.object({
          channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          channelConfiguration: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          duration: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          maximumBitrate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          maximumFramerate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          specialFeature: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations',
    sValidator(
      'query',
      v.partial(
        v.object({
          channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Placeholder documentation for MaxResults'),
          ),
          maximumBitrate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          maximumFramerate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          specialFeature: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/offerings/:offeringId/purchase',
    sValidator(
      'param',
      v.object({
        offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Placeholder documentation for __integerMin1'),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        renewalSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AutomaticRenewal: v.intersect([
                  ReservationAutomaticRenewalSchema,
                  v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
                ]),
                RenewalCount: v.intersect([
                  IntegerMin1Schema,
                  v.pipe(v.any(), v.description('Count for the reservation renewal')),
                ]),
              }),
            ),
            v.description('The Renewal settings for Reservations'),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        start: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reboot',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          force: v.pipe(
            v.picklist(['NO', 'YES']),
            v.description('Whether or not to force reboot the input device.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reject',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/start',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/startInputDeviceMaintenanceWindow',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/start',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/stop',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/stop',
    sValidator(
      'param',
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/transfer',
    sValidator(
      'param',
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          targetCustomerId: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          targetRegion: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          transferMessage: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/channelClass',
    sValidator(
      'param',
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        channelClass: v.pipe(
          v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
          v.description(
            'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          ),
        ),
        destinations: v.optional(
          v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
