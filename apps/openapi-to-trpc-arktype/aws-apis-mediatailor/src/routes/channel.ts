import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdBreakSchema,
  ClipRangeSchema,
  CreateChannelResponseSchema,
  CreateProgramResponseSchema,
  DeleteChannelPolicyResponseSchema,
  DeleteChannelResponseSchema,
  DeleteProgramResponseSchema,
  DescribeChannelResponseSchema,
  DescribeProgramResponseSchema,
  GetChannelPolicyResponseSchema,
  GetChannelScheduleResponseSchema,
  PutChannelPolicyResponseSchema,
  RequestOutputItemSchema,
  StartChannelResponseSchema,
  StopChannelResponseSchema,
  StringSchema,
  TransitionSchema,
  UpdateChannelResponseSchema,
  UpdateProgramResponseSchema,
  UpdateProgramTransitionSchema,
} from '../components'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannelChannelName: t.procedure
    .input(type({ ChannelName: 'string' }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelName: t.procedure
    .input(
      type({
        ChannelName: 'string',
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
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelName: t.procedure
    .input(
      type({
        ChannelName: 'string',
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
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelName: t.procedure
    .input(type({ ChannelName: 'string' }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameProgramProgramName: t.procedure
    .input(type({ ChannelName: 'string', ProgramName: 'string' }))
    .output(DescribeProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameProgramProgramName: t.procedure
    .input(
      type({
        ChannelName: 'string',
        ProgramName: 'string',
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
    )
    .output(UpdateProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelNameProgramProgramName: t.procedure
    .input(
      type({
        ChannelName: 'string',
        ProgramName: 'string',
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
    )
    .output(CreateProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNameProgramProgramName: t.procedure
    .input(type({ ChannelName: 'string', ProgramName: 'string' }))
    .output(DeleteProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNamePolicy: t.procedure
    .input(type({ ChannelName: 'string' }))
    .output(GetChannelPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNamePolicy: t.procedure
    .input(
      type({
        ChannelName: 'string',
        Policy: type('string').describe(
          'Adds an IAM role that determines the permissions of your channel.',
        ),
      }),
    )
    .output(PutChannelPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNamePolicy: t.procedure
    .input(type({ ChannelName: 'string' }))
    .output(DeleteChannelPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameSchedule: t.procedure
    .input(
      type({
        ChannelName: 'string',
        'durationMinutes?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetChannelScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStart: t.procedure
    .input(type({ ChannelName: 'string' }))
    .output(StartChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStop: t.procedure
    .input(type({ ChannelName: 'string' }))
    .output(StopChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
