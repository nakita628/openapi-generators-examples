import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({
        FillerSlate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceLocationName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the source location where the slate VOD source is stored.',
                    ),
                  ),
                ]),
                VodSourceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Slate VOD source configuration.'),
          ),
        ),
        Outputs: v.pipe(
          v.array(RequestOutputItemSchema),
          v.description('An object that represents an object in the CreateChannel request.'),
        ),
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({
        FillerSlate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceLocationName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the source location where the slate VOD source is stored.',
                    ),
                  ),
                ]),
                VodSourceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Slate VOD source configuration.'),
          ),
        ),
        Outputs: v.pipe(
          v.array(RequestOutputItemSchema),
          v.description('An object that represents an object in the CreateChannel request.'),
        ),
        PlaybackMode: v.pipe(
          v.picklist(['LOOP', 'LINEAR']),
          v.description(
            '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            ),
          ),
        ),
        Tier: v.optional(
          v.pipe(v.picklist(['BASIC', 'STANDARD']), v.description('The tier of the channel.')),
        ),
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({
        AdBreaks: v.optional(
          v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
        ),
        ScheduleConfiguration: v.pipe(
          v.partial(
            v.object({
              ClipRange: v.intersect([
                ClipRangeSchema,
                v.pipe(v.any(), v.description('Program clip range configuration.')),
              ]),
              Transition: v.intersect([
                UpdateProgramTransitionSchema,
                v.pipe(v.any(), v.description('Program transition configuration.')),
              ]),
            }),
          ),
          v.description('Schedule configuration parameters.'),
        ),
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
    validator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({
        AdBreaks: v.optional(
          v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
        ),
        LiveSourceName: v.optional(
          v.pipe(v.string(), v.description('The name of the LiveSource for this Program.')),
        ),
        ScheduleConfiguration: v.pipe(
          v.partial(
            v.object({
              ClipRange: v.intersect([
                ClipRangeSchema,
                v.pipe(v.any(), v.description('Program clip range configuration.')),
              ]),
              Transition: v.intersect([
                TransitionSchema,
                v.pipe(v.any(), v.description('Program transition configurations.')),
              ]),
            }),
          ),
          v.description(
            'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          ),
        ),
        SourceLocationName: v.pipe(v.string(), v.description('The name of the source location.')),
        VodSourceName: v.optional(
          v.pipe(v.string(), v.description("The name that's used to refer to a VOD source.")),
        ),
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
    validator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({
        Policy: v.pipe(
          v.string(),
          v.description('Adds an IAM role that determines the permissions of your channel.'),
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          durationMinutes: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
    validator('param', v.object({ ChannelName: v.string() })),
    validator(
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
