import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator(
      'json',
      z.object({
        FillerSlate: z
          .object({
            SourceLocationName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
                  }),
              )
              .exactOptional(),
            VodSourceName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Slate VOD source configuration.' })
          .exactOptional(),
        Outputs: z
          .array(RequestOutputItemSchema)
          .meta({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator(
      'json',
      z.object({
        FillerSlate: z
          .object({
            SourceLocationName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
                  }),
              )
              .exactOptional(),
            VodSourceName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Slate VOD source configuration.' })
          .exactOptional(),
        Outputs: z
          .array(RequestOutputItemSchema)
          .meta({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
        PlaybackMode: z
          .enum(['LOOP', 'LINEAR'])
          .meta({
            description:
              '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
        Tier: z
          .enum(['BASIC', 'STANDARD'])
          .meta({ description: 'The tier of the channel.' })
          .exactOptional(),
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string(), ProgramName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string(), ProgramName: z.string() })),
    validator(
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
    validator(
      'json',
      z.object({
        AdBreaks: z
          .array(AdBreakSchema)
          .meta({ description: 'The ad break configuration settings.' })
          .exactOptional(),
        ScheduleConfiguration: z
          .object({
            ClipRange: z
              .intersection(
                ClipRangeSchema,
                z.any().meta({ description: 'Program clip range configuration.' }),
              )
              .exactOptional(),
            Transition: z
              .intersection(
                UpdateProgramTransitionSchema,
                z.any().meta({ description: 'Program transition configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Schedule configuration parameters.' }),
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
    validator('param', z.object({ ChannelName: z.string(), ProgramName: z.string() })),
    validator(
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
    validator(
      'json',
      z.object({
        AdBreaks: z
          .array(AdBreakSchema)
          .meta({ description: 'The ad break configuration settings.' })
          .exactOptional(),
        LiveSourceName: z
          .string()
          .meta({ description: 'The name of the LiveSource for this Program.' })
          .exactOptional(),
        ScheduleConfiguration: z
          .object({
            ClipRange: z
              .intersection(
                ClipRangeSchema,
                z.any().meta({ description: 'Program clip range configuration.' }),
              )
              .exactOptional(),
            Transition: z
              .intersection(
                TransitionSchema,
                z.any().meta({ description: 'Program transition configurations.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          }),
        SourceLocationName: z.string().meta({ description: 'The name of the source location.' }),
        VodSourceName: z
          .string()
          .meta({ description: "The name that's used to refer to a VOD source." })
          .exactOptional(),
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
    validator('param', z.object({ ChannelName: z.string(), ProgramName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator(
      'json',
      z.object({
        Policy: z
          .string()
          .meta({
            description: 'Adds an IAM role that determines the permissions of your channel.',
          }),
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
      'query',
      z.object({
        durationMinutes: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
    validator('param', z.object({ ChannelName: z.string() })),
    validator(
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
