import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/delete',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        channelIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        inputIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        inputSecurityGroupIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        multiplexIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/start',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        channelIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        multiplexIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/batch/stop',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        channelIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        multiplexIds: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId/schedule',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/schedule',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        creates: Type.Optional(
          Type.Object(
            {
              ScheduleActions: Type.Optional(
                Type.Intersect([
                  ListOfScheduleActionSchema,
                  Type.Any({ description: 'A list of schedule actions to create.' }),
                ]),
              ),
            },
            {
              description:
                'A list of schedule actions to create (in a request) or that have been created (in a response).',
            },
          ),
        ),
        deletes: Type.Optional(
          Type.Object(
            {
              ActionNames: Type.Optional(
                Type.Intersect([
                  ListOfStringSchema,
                  Type.Any({ description: 'A list of schedule actions to delete.' }),
                ]),
              ),
            },
            { description: 'A list of schedule actions to delete.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId/schedule',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/cancel',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/claimDevice',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cdiInputSpecification: Type.Optional(
          Type.Object(
            {
              Resolution: Type.Optional(
                Type.Intersect([
                  CdiInputResolutionSchema,
                  Type.Any({ description: 'Maximum CDI input resolution' }),
                ]),
              ),
            },
            { description: 'Placeholder documentation for CdiInputSpecification' },
          ),
        ),
        channelClass: Type.Optional(
          Type.Union([Type.Literal('STANDARD'), Type.Literal('SINGLE_PIPELINE')], {
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          }),
        ),
        destinations: Type.Optional(
          Type.Array(OutputDestinationSchema, {
            description: 'Placeholder documentation for __listOfOutputDestination',
          }),
        ),
        encoderSettings: Type.Optional(
          Type.Object(
            {
              AudioDescriptions: Type.Optional(
                Type.Intersect([ListOfAudioDescriptionSchema, Type.Any()]),
              ),
              AvailBlanking: Type.Optional(
                Type.Intersect([
                  AvailBlankingSchema,
                  Type.Any({ description: 'Settings for ad avail blanking.' }),
                ]),
              ),
              AvailConfiguration: Type.Optional(
                Type.Intersect([
                  AvailConfigurationSchema,
                  Type.Any({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
                ]),
              ),
              BlackoutSlate: Type.Optional(
                Type.Intersect([
                  BlackoutSlateSchema,
                  Type.Any({ description: 'Settings for blackout slate.' }),
                ]),
              ),
              CaptionDescriptions: Type.Optional(
                Type.Intersect([
                  ListOfCaptionDescriptionSchema,
                  Type.Any({ description: 'Settings for caption decriptions' }),
                ]),
              ),
              FeatureActivations: Type.Optional(
                Type.Intersect([
                  FeatureActivationsSchema,
                  Type.Any({ description: 'Feature Activations' }),
                ]),
              ),
              GlobalConfiguration: Type.Optional(
                Type.Intersect([
                  GlobalConfigurationSchema,
                  Type.Any({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
                ]),
              ),
              MotionGraphicsConfiguration: Type.Optional(
                Type.Intersect([
                  MotionGraphicsConfigurationSchema,
                  Type.Any({ description: 'Settings for motion graphics.' }),
                ]),
              ),
              NielsenConfiguration: Type.Optional(
                Type.Intersect([
                  NielsenConfigurationSchema,
                  Type.Any({ description: 'Nielsen configuration settings.' }),
                ]),
              ),
              OutputGroups: Type.Optional(Type.Intersect([ListOfOutputGroupSchema, Type.Any()])),
              TimecodeConfig: Type.Optional(
                Type.Intersect([
                  TimecodeConfigSchema,
                  Type.Any({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
                ]),
              ),
              VideoDescriptions: Type.Optional(
                Type.Intersect([ListOfVideoDescriptionSchema, Type.Any()]),
              ),
            },
            { description: 'Encoder Settings' },
          ),
        ),
        inputAttachments: Type.Optional(
          Type.Array(InputAttachmentSchema, {
            description: 'Placeholder documentation for __listOfInputAttachment',
          }),
        ),
        inputSpecification: Type.Optional(
          Type.Object(
            {
              Codec: Type.Optional(
                Type.Intersect([InputCodecSchema, Type.Any({ description: 'Input codec' })]),
              ),
              MaximumBitrate: Type.Optional(
                Type.Intersect([
                  InputMaximumBitrateSchema,
                  Type.Any({ description: 'Maximum input bitrate, categorized coarsely' }),
                ]),
              ),
              Resolution: Type.Optional(
                Type.Intersect([
                  InputResolutionSchema,
                  Type.Any({ description: 'Input resolution, categorized coarsely' }),
                ]),
              ),
            },
            { description: 'Placeholder documentation for InputSpecification' },
          ),
        ),
        logLevel: Type.Optional(
          Type.Union(
            [
              Type.Literal('ERROR'),
              Type.Literal('WARNING'),
              Type.Literal('INFO'),
              Type.Literal('DEBUG'),
              Type.Literal('DISABLED'),
            ],
            { description: 'The log level the user wants for their channel.' },
          ),
        ),
        maintenance: Type.Optional(
          Type.Object(
            {
              MaintenanceDay: Type.Optional(
                Type.Intersect([
                  MaintenanceDaySchema,
                  Type.Any({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
                ]),
              ),
              MaintenanceStartTime: Type.Optional(
                Type.Intersect([
                  StringPattern010920300Schema,
                  Type.Any({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
                ]),
              ),
            },
            { description: 'Placeholder documentation for MaintenanceCreateSettings' },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        requestId: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        reserved: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        roleArn: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
        vpc: Type.Optional(
          Type.Object(
            {
              PublicAddressAllocationIds: Type.Optional(
                Type.Intersect([
                  ListOfStringSchema,
                  Type.Any({
                    description:
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                  }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  ListOfStringSchema,
                  Type.Any({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                  }),
                ]),
              ),
              SubnetIds: Type.Optional(
                Type.Intersect([
                  ListOfStringSchema,
                  Type.Any({
                    description:
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
                ]),
              ),
            },
            {
              description:
                'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        destinations: Type.Optional(
          Type.Array(InputDestinationRequestSchema, {
            description: 'Placeholder documentation for __listOfInputDestinationRequest',
          }),
        ),
        inputDevices: Type.Optional(
          Type.Array(InputDeviceSettingsSchema, {
            description: 'Placeholder documentation for __listOfInputDeviceSettings',
          }),
        ),
        inputSecurityGroups: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        mediaConnectFlows: Type.Optional(
          Type.Array(MediaConnectFlowRequestSchema, {
            description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        requestId: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        roleArn: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        sources: Type.Optional(
          Type.Array(InputSourceRequestSchema, {
            description: 'Placeholder documentation for __listOfInputSourceRequest',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('UDP_PUSH'),
              Type.Literal('RTP_PUSH'),
              Type.Literal('RTMP_PUSH'),
              Type.Literal('RTMP_PULL'),
              Type.Literal('URL_PULL'),
              Type.Literal('MP4_FILE'),
              Type.Literal('MEDIACONNECT'),
              Type.Literal('INPUT_DEVICE'),
              Type.Literal('AWS_CDI'),
              Type.Literal('TS_FILE'),
            ],
            { description: 'The different types of inputs that AWS Elemental MediaLive supports.' },
          ),
        ),
        vpc: Type.Optional(
          Type.Object(
            {
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  ListOfStringSchema,
                  Type.Any({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                  }),
                ]),
              ),
              SubnetIds: Type.Optional(
                Type.Intersect([
                  ListOfStringSchema,
                  Type.Any({
                    description:
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
                ]),
              ),
            },
            {
              description:
                'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputSecurityGroups',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
        whitelistRules: Type.Optional(
          Type.Array(InputWhitelistRuleCidrSchema, {
            description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        availabilityZones: Type.Array(StringSchema, {
          description: 'Placeholder documentation for __listOf__string',
        }),
        multiplexSettings: Type.Object(
          {
            MaximumVideoBufferDelayMilliseconds: Type.Optional(
              Type.Intersect([
                IntegerMin800Max3000Schema,
                Type.Any({ description: 'Maximum video buffer delay in milliseconds.' }),
              ]),
            ),
            TransportStreamBitrate: Type.Optional(
              Type.Intersect([
                IntegerMin1000000Max100000000Schema,
                Type.Any({ description: 'Transport stream bit rate.' }),
              ]),
            ),
            TransportStreamId: Type.Optional(
              Type.Intersect([
                IntegerMin0Max65535Schema,
                Type.Any({ description: 'Transport stream ID.' }),
              ]),
            ),
            TransportStreamReservedBitrate: Type.Optional(
              Type.Intersect([
                IntegerMin0Max100000000Schema,
                Type.Any({ description: 'Transport stream reserved bit rate.' }),
              ]),
            ),
          },
          { description: 'Contains configuration for a Multiplex event' },
        ),
        name: Type.String({ description: 'Placeholder documentation for __string' }),
        requestId: Type.String({ description: 'Placeholder documentation for __string' }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/programs',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        multiplexProgramSettings: Type.Object(
          {
            PreferredChannelPipeline: Type.Optional(
              Type.Intersect([
                PreferredChannelPipelineSchema,
                Type.Any({
                  description:
                    'Indicates which pipeline is preferred by the multiplex for program ingest.',
                }),
              ]),
            ),
            ProgramNumber: Type.Optional(
              Type.Intersect([
                IntegerMin0Max65535Schema,
                Type.Any({ description: 'Unique program number.' }),
              ]),
            ),
            ServiceDescriptor: Type.Optional(
              Type.Intersect([
                MultiplexProgramServiceDescriptorSchema,
                Type.Any({
                  description:
                    'Transport stream service descriptor configuration for the Multiplex program.',
                }),
              ]),
            ),
            VideoSettings: Type.Optional(
              Type.Intersect([
                MultiplexVideoSettingsSchema,
                Type.Any({ description: 'Program video settings configuration.' }),
              ]),
            ),
          },
          { description: 'Multiplex Program settings configuration.' },
        ),
        programName: Type.String({ description: 'Placeholder documentation for __string' }),
        requestId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputs/:inputId/partners',
    tbValidator(
      'param',
      Type.Object({
        inputId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        requestId: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/tags/:resource-arn',
    tbValidator(
      'param',
      Type.Object({
        'resource-arn': Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/tags/:resource-arn',
    tbValidator(
      'param',
      Type.Object({
        'resource-arn': Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/channels/:channelId',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cdiInputSpecification: Type.Optional(
          Type.Object(
            {
              Resolution: Type.Optional(
                Type.Intersect([
                  CdiInputResolutionSchema,
                  Type.Any({ description: 'Maximum CDI input resolution' }),
                ]),
              ),
            },
            { description: 'Placeholder documentation for CdiInputSpecification' },
          ),
        ),
        destinations: Type.Optional(
          Type.Array(OutputDestinationSchema, {
            description: 'Placeholder documentation for __listOfOutputDestination',
          }),
        ),
        encoderSettings: Type.Optional(
          Type.Object(
            {
              AudioDescriptions: Type.Optional(
                Type.Intersect([ListOfAudioDescriptionSchema, Type.Any()]),
              ),
              AvailBlanking: Type.Optional(
                Type.Intersect([
                  AvailBlankingSchema,
                  Type.Any({ description: 'Settings for ad avail blanking.' }),
                ]),
              ),
              AvailConfiguration: Type.Optional(
                Type.Intersect([
                  AvailConfigurationSchema,
                  Type.Any({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
                ]),
              ),
              BlackoutSlate: Type.Optional(
                Type.Intersect([
                  BlackoutSlateSchema,
                  Type.Any({ description: 'Settings for blackout slate.' }),
                ]),
              ),
              CaptionDescriptions: Type.Optional(
                Type.Intersect([
                  ListOfCaptionDescriptionSchema,
                  Type.Any({ description: 'Settings for caption decriptions' }),
                ]),
              ),
              FeatureActivations: Type.Optional(
                Type.Intersect([
                  FeatureActivationsSchema,
                  Type.Any({ description: 'Feature Activations' }),
                ]),
              ),
              GlobalConfiguration: Type.Optional(
                Type.Intersect([
                  GlobalConfigurationSchema,
                  Type.Any({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
                ]),
              ),
              MotionGraphicsConfiguration: Type.Optional(
                Type.Intersect([
                  MotionGraphicsConfigurationSchema,
                  Type.Any({ description: 'Settings for motion graphics.' }),
                ]),
              ),
              NielsenConfiguration: Type.Optional(
                Type.Intersect([
                  NielsenConfigurationSchema,
                  Type.Any({ description: 'Nielsen configuration settings.' }),
                ]),
              ),
              OutputGroups: Type.Optional(Type.Intersect([ListOfOutputGroupSchema, Type.Any()])),
              TimecodeConfig: Type.Optional(
                Type.Intersect([
                  TimecodeConfigSchema,
                  Type.Any({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
                ]),
              ),
              VideoDescriptions: Type.Optional(
                Type.Intersect([ListOfVideoDescriptionSchema, Type.Any()]),
              ),
            },
            { description: 'Encoder Settings' },
          ),
        ),
        inputAttachments: Type.Optional(
          Type.Array(InputAttachmentSchema, {
            description: 'Placeholder documentation for __listOfInputAttachment',
          }),
        ),
        inputSpecification: Type.Optional(
          Type.Object(
            {
              Codec: Type.Optional(
                Type.Intersect([InputCodecSchema, Type.Any({ description: 'Input codec' })]),
              ),
              MaximumBitrate: Type.Optional(
                Type.Intersect([
                  InputMaximumBitrateSchema,
                  Type.Any({ description: 'Maximum input bitrate, categorized coarsely' }),
                ]),
              ),
              Resolution: Type.Optional(
                Type.Intersect([
                  InputResolutionSchema,
                  Type.Any({ description: 'Input resolution, categorized coarsely' }),
                ]),
              ),
            },
            { description: 'Placeholder documentation for InputSpecification' },
          ),
        ),
        logLevel: Type.Optional(
          Type.Union(
            [
              Type.Literal('ERROR'),
              Type.Literal('WARNING'),
              Type.Literal('INFO'),
              Type.Literal('DEBUG'),
              Type.Literal('DISABLED'),
            ],
            { description: 'The log level the user wants for their channel.' },
          ),
        ),
        maintenance: Type.Optional(
          Type.Object(
            {
              MaintenanceDay: Type.Optional(
                Type.Intersect([
                  MaintenanceDaySchema,
                  Type.Any({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
                ]),
              ),
              MaintenanceScheduledDate: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                  }),
                ]),
              ),
              MaintenanceStartTime: Type.Optional(
                Type.Intersect([
                  StringPattern010920300Schema,
                  Type.Any({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
                ]),
              ),
            },
            { description: 'Placeholder documentation for MaintenanceUpdateSettings' },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        roleArn: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/channels/:channelId',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputs/:inputId',
    tbValidator(
      'param',
      Type.Object({
        inputId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputs/:inputId',
    tbValidator(
      'param',
      Type.Object({
        inputId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        destinations: Type.Optional(
          Type.Array(InputDestinationRequestSchema, {
            description: 'Placeholder documentation for __listOfInputDestinationRequest',
          }),
        ),
        inputDevices: Type.Optional(
          Type.Array(InputDeviceRequestSchema, {
            description: 'Placeholder documentation for __listOfInputDeviceRequest',
          }),
        ),
        inputSecurityGroups: Type.Optional(
          Type.Array(StringSchema, {
            description: 'Placeholder documentation for __listOf__string',
          }),
        ),
        mediaConnectFlows: Type.Optional(
          Type.Array(MediaConnectFlowRequestSchema, {
            description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        roleArn: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        sources: Type.Optional(
          Type.Array(InputSourceRequestSchema, {
            description: 'Placeholder documentation for __listOfInputSourceRequest',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputs/:inputId',
    tbValidator(
      'param',
      Type.Object({
        inputId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    tbValidator(
      'param',
      Type.Object({
        inputSecurityGroupId: Type.String({
          description: 'Placeholder documentation for __string',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    tbValidator(
      'param',
      Type.Object({
        inputSecurityGroupId: Type.String({
          description: 'Placeholder documentation for __string',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
        whitelistRules: Type.Optional(
          Type.Array(InputWhitelistRuleCidrSchema, {
            description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    tbValidator(
      'param',
      Type.Object({
        inputSecurityGroupId: Type.String({
          description: 'Placeholder documentation for __string',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        multiplexSettings: Type.Optional(
          Type.Object(
            {
              MaximumVideoBufferDelayMilliseconds: Type.Optional(
                Type.Intersect([
                  IntegerMin800Max3000Schema,
                  Type.Any({ description: 'Maximum video buffer delay in milliseconds.' }),
                ]),
              ),
              TransportStreamBitrate: Type.Optional(
                Type.Intersect([
                  IntegerMin1000000Max100000000Schema,
                  Type.Any({ description: 'Transport stream bit rate.' }),
                ]),
              ),
              TransportStreamId: Type.Optional(
                Type.Intersect([
                  IntegerMin0Max65535Schema,
                  Type.Any({ description: 'Transport stream ID.' }),
                ]),
              ),
              TransportStreamReservedBitrate: Type.Optional(
                Type.Intersect([
                  IntegerMin0Max100000000Schema,
                  Type.Any({ description: 'Transport stream reserved bit rate.' }),
                ]),
              ),
            },
            { description: 'Contains configuration for a Multiplex event' },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
        programName: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
        programName: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        multiplexProgramSettings: Type.Optional(
          Type.Object(
            {
              PreferredChannelPipeline: Type.Optional(
                Type.Intersect([
                  PreferredChannelPipelineSchema,
                  Type.Any({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
                ]),
              ),
              ProgramNumber: Type.Optional(
                Type.Intersect([
                  IntegerMin0Max65535Schema,
                  Type.Any({ description: 'Unique program number.' }),
                ]),
              ),
              ServiceDescriptor: Type.Optional(
                Type.Intersect([
                  MultiplexProgramServiceDescriptorSchema,
                  Type.Any({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
                ]),
              ),
              VideoSettings: Type.Optional(
                Type.Intersect([
                  MultiplexVideoSettingsSchema,
                  Type.Any({ description: 'Program video settings configuration.' }),
                ]),
              ),
            },
            { description: 'Multiplex Program settings configuration.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
        programName: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations/:reservationId',
    tbValidator(
      'param',
      Type.Object({
        reservationId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/reservations/:reservationId',
    tbValidator(
      'param',
      Type.Object({
        reservationId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        renewalSettings: Type.Optional(
          Type.Object(
            {
              AutomaticRenewal: Type.Optional(
                Type.Intersect([
                  ReservationAutomaticRenewalSchema,
                  Type.Any({ description: 'Automatic renewal status for the reservation' }),
                ]),
              ),
              RenewalCount: Type.Optional(
                Type.Intersect([
                  IntegerMin1Schema,
                  Type.Any({ description: 'Count for the reservation renewal' }),
                ]),
              ),
            },
            { description: 'The Renewal settings for Reservations' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/reservations/:reservationId',
    tbValidator(
      'param',
      Type.Object({
        reservationId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/prod/tags/:resource-arn#tagKeys',
    tbValidator(
      'param',
      Type.Object({
        'resource-arn': Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tagKeys: Type.Array(StringSchema, {
          description: 'Placeholder documentation for __listOf__string',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/inputDevices/:inputDeviceId',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hdDeviceSettings: Type.Optional(
          Type.Object(
            {
              ConfiguredInput: Type.Optional(
                Type.Intersect([
                  InputDeviceConfiguredInputSchema,
                  Type.Any({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  }),
                ]),
              ),
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
                ]),
              ),
              LatencyMs: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
                ]),
              ),
            },
            { description: 'Configurable settings for the input device.' },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        uhdDeviceSettings: Type.Optional(
          Type.Object(
            {
              ConfiguredInput: Type.Optional(
                Type.Intersect([
                  InputDeviceConfiguredInputSchema,
                  Type.Any({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  }),
                ]),
              ),
              MaxBitrate: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
                ]),
              ),
              LatencyMs: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
                ]),
              ),
            },
            { description: 'Configurable settings for the input device.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices/:inputDeviceId/thumbnailData#accept',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        accept: Type.Literal('image/jpeg', {
          description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings/:offeringId',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDeviceTransfers#transferType',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        transferType: Type.String({ description: 'Placeholder documentation for __string' }),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/inputDevices',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/offerings',
    tbValidator(
      'query',
      Type.Object({
        channelClass: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        channelConfiguration: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        codec: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        duration: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maximumBitrate: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        maximumFramerate: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        resolution: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        resourceType: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        specialFeature: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        videoQuality: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prod/reservations',
    tbValidator(
      'query',
      Type.Object({
        channelClass: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        codec: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maximumBitrate: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        maximumFramerate: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        resolution: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        resourceType: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        specialFeature: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        videoQuality: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/offerings/:offeringId/purchase',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        count: Type.Integer({
          minimum: 1,
          description: 'Placeholder documentation for __integerMin1',
        }),
        name: Type.Optional(Type.String({ description: 'Placeholder documentation for __string' })),
        renewalSettings: Type.Optional(
          Type.Object(
            {
              AutomaticRenewal: Type.Optional(
                Type.Intersect([
                  ReservationAutomaticRenewalSchema,
                  Type.Any({ description: 'Automatic renewal status for the reservation' }),
                ]),
              ),
              RenewalCount: Type.Optional(
                Type.Intersect([
                  IntegerMin1Schema,
                  Type.Any({ description: 'Count for the reservation renewal' }),
                ]),
              ),
            },
            { description: 'The Renewal settings for Reservations' },
          ),
        ),
        requestId: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        start: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Placeholder documentation for Tags',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reboot',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        force: Type.Optional(
          Type.Union([Type.Literal('NO'), Type.Literal('YES')], {
            description: 'Whether or not to force reboot the input device.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reject',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/start',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/startInputDeviceMaintenanceWindow',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/start',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/channels/:channelId/stop',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/multiplexes/:multiplexId/stop',
    tbValidator(
      'param',
      Type.Object({
        multiplexId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/transfer',
    tbValidator(
      'param',
      Type.Object({
        inputDeviceId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        targetCustomerId: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        targetRegion: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
        transferMessage: Type.Optional(
          Type.String({ description: 'Placeholder documentation for __string' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prod/channels/:channelId/channelClass',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({ description: 'Placeholder documentation for __string' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        channelClass: Type.Union([Type.Literal('STANDARD'), Type.Literal('SINGLE_PIPELINE')], {
          description:
            'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
        }),
        destinations: Type.Optional(
          Type.Array(OutputDestinationSchema, {
            description: 'Placeholder documentation for __listOfOutputDestination',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
