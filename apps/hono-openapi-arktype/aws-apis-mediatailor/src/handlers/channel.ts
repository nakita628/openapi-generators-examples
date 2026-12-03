import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateChannelResponseSchema,
  StringSchema,
  RequestOutputItemSchema,
  CreateProgramResponseSchema,
  AdBreakSchema,
  ClipRangeSchema,
  TransitionSchema,
  DeleteChannelResponseSchema,
  DeleteChannelPolicyResponseSchema,
  DeleteProgramResponseSchema,
  DescribeChannelResponseSchema,
  DescribeProgramResponseSchema,
  GetChannelPolicyResponseSchema,
  GetChannelScheduleResponseSchema,
  PutChannelPolicyResponseSchema,
  StartChannelResponseSchema,
  StopChannelResponseSchema,
  UpdateChannelResponseSchema,
  UpdateProgramResponseSchema,
  UpdateProgramTransitionSchema,
} from '../components'

export const channelHandler = new Hono()
  .get(
    '/channel/:ChannelName',
    describeRoute({
      operationId: 'DescribeChannel',
      description:
        'Describes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeChannelResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    '/channel/:ChannelName',
    describeRoute({
      operationId: 'UpdateChannel',
      description:
        'Updates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateChannelResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        'FillerSlate?': type({
          'SourceLocationName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the source location where the slate VOD source is stored.',
            ),
          ),
          'VodSourceName?': type(StringSchema).and(
            type('unknown').describe(
              'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
            ),
          ),
        }).describe('Slate VOD source configuration.'),
        Outputs: type(RequestOutputItemSchema)
          .array()
          .describe('An object that represents an object in the CreateChannel request.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/:ChannelName',
    describeRoute({
      operationId: 'CreateChannel',
      description:
        'Creates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateChannelResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        'FillerSlate?': type({
          'SourceLocationName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the source location where the slate VOD source is stored.',
            ),
          ),
          'VodSourceName?': type(StringSchema).and(
            type('unknown').describe(
              'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
            ),
          ),
        }).describe('Slate VOD source configuration.'),
        Outputs: type(RequestOutputItemSchema)
          .array()
          .describe('An object that represents an object in the CreateChannel request.'),
        PlaybackMode: type("'LOOP' | 'LINEAR'").describe(
          '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
        'Tier?': type("'BASIC' | 'STANDARD'").describe('The tier of the channel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel/:ChannelName',
    describeRoute({
      operationId: 'DeleteChannel',
      description:
        'Deletes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteChannelResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    '/channel/:ChannelName/program/:ProgramName',
    describeRoute({
      operationId: 'DescribeProgram',
      description:
        'Describes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeProgramResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string', ProgramName: 'string' })),
    validator(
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
    '/channel/:ChannelName/program/:ProgramName',
    describeRoute({
      operationId: 'UpdateProgram',
      description: 'Updates a program within a channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateProgramResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string', ProgramName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        'AdBreaks?': type(AdBreakSchema).array().describe('The ad break configuration settings.'),
        ScheduleConfiguration: type({
          'ClipRange?': type(ClipRangeSchema).and(
            type('unknown').describe('Program clip range configuration.'),
          ),
          'Transition?': type(UpdateProgramTransitionSchema).and(
            type('unknown').describe('Program transition configuration.'),
          ),
        }).describe('Schedule configuration parameters.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/:ChannelName/program/:ProgramName',
    describeRoute({
      operationId: 'CreateProgram',
      description:
        'Creates a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateProgramResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string', ProgramName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        'AdBreaks?': type(AdBreakSchema).array().describe('The ad break configuration settings.'),
        'LiveSourceName?': type('string').describe('The name of the LiveSource for this Program.'),
        ScheduleConfiguration: type({
          'ClipRange?': type(ClipRangeSchema).and(
            type('unknown').describe('Program clip range configuration.'),
          ),
          'Transition?': type(TransitionSchema).and(
            type('unknown').describe('Program transition configurations.'),
          ),
        }).describe(
          'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
        ),
        SourceLocationName: type('string').describe('The name of the source location.'),
        'VodSourceName?': type('string').describe("The name that's used to refer to a VOD source."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel/:ChannelName/program/:ProgramName',
    describeRoute({
      operationId: 'DeleteProgram',
      description:
        'Deletes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteProgramResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string', ProgramName: 'string' })),
    validator(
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
    '/channel/:ChannelName/policy',
    describeRoute({
      operationId: 'GetChannelPolicy',
      description:
        "Returns the channel's IAM policy. IAM policies are used to control access to your channel.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetChannelPolicyResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    '/channel/:ChannelName/policy',
    describeRoute({
      operationId: 'PutChannelPolicy',
      description:
        'Creates an IAM policy for the channel. IAM policies are used to control access to your channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutChannelPolicyResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    validator(
      'json',
      type({
        Policy: type('string').describe(
          'Adds an IAM role that determines the permissions of your channel.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel/:ChannelName/policy',
    describeRoute({
      operationId: 'DeleteChannelPolicy',
      description: 'The channel policy to delete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteChannelPolicyResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    '/channel/:ChannelName/schedule',
    describeRoute({
      operationId: 'GetChannelSchedule',
      description: "Retrieves information about your channel's schedule.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetChannelScheduleResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
      'query',
      type({
        'durationMinutes?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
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
    '/channel/:ChannelName/start',
    describeRoute({
      operationId: 'StartChannel',
      description:
        'Starts a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartChannelResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
    '/channel/:ChannelName/stop',
    describeRoute({
      operationId: 'StopChannel',
      description:
        'Stops a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StopChannelResponseSchema) } },
        },
      },
    }),
    validator('param', type({ ChannelName: 'string' })),
    validator(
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
