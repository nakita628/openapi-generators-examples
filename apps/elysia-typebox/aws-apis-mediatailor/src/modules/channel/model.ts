import { t, type UnwrapSchema } from 'elysia'
import {
  AdBreakSchema,
  ClipRangeSchema,
  RequestOutputItemSchema,
  TransitionSchema,
  UpdateProgramTransitionSchema,
  StringSchema,
} from '../../components/schemas'

export const ChannelModel = {
  DescribeChannelParams: t.Object({ ChannelName: t.String() }),
  DescribeChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelParams: t.Object({ ChannelName: t.String() }),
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
    FillerSlate: t.Optional(
      t.Object(
        {
          SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Slate VOD source configuration.' },
      ),
    ),
    Outputs: t.Array(RequestOutputItemSchema, {
      description: 'An object that represents an object in the CreateChannel request.',
    }),
  }),
  CreateChannelParams: t.Object({ ChannelName: t.String() }),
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
    FillerSlate: t.Optional(
      t.Object(
        {
          SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Slate VOD source configuration.' },
      ),
    ),
    Outputs: t.Array(RequestOutputItemSchema, {
      description: 'An object that represents an object in the CreateChannel request.',
    }),
    PlaybackMode: t.UnionEnum(['LOOP', 'LINEAR'], {
      description:
        '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
      default: undefined,
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      }),
    ),
    Tier: t.Optional(
      t.UnionEnum(['BASIC', 'STANDARD'], {
        description: 'The tier of the channel.',
        default: undefined,
      }),
    ),
  }),
  DeleteChannelParams: t.Object({ ChannelName: t.String() }),
  DeleteChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeProgramParams: t.Object({ ChannelName: t.String(), ProgramName: t.String() }),
  DescribeProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProgramParams: t.Object({ ChannelName: t.String(), ProgramName: t.String() }),
  UpdateProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProgramBody: t.Object({
    AdBreaks: t.Optional(
      t.Array(AdBreakSchema, { description: 'The ad break configuration settings.' }),
    ),
    ScheduleConfiguration: t.Object(
      {
        ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
        Transition: t.Optional(t.Intersect([UpdateProgramTransitionSchema, t.Unknown()])),
      },
      { description: 'Schedule configuration parameters.' },
    ),
  }),
  CreateProgramParams: t.Object({ ChannelName: t.String(), ProgramName: t.String() }),
  CreateProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProgramBody: t.Object({
    AdBreaks: t.Optional(
      t.Array(AdBreakSchema, { description: 'The ad break configuration settings.' }),
    ),
    LiveSourceName: t.Optional(
      t.String({ description: 'The name of the LiveSource for this Program.' }),
    ),
    ScheduleConfiguration: t.Object(
      {
        ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
        Transition: t.Optional(t.Intersect([TransitionSchema, t.Unknown()])),
      },
      {
        description:
          'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
      },
    ),
    SourceLocationName: t.String({ description: 'The name of the source location.' }),
    VodSourceName: t.Optional(
      t.String({ description: "The name that's used to refer to a VOD source." }),
    ),
  }),
  DeleteProgramParams: t.Object({ ChannelName: t.String(), ProgramName: t.String() }),
  DeleteProgramHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetChannelPolicyParams: t.Object({ ChannelName: t.String() }),
  GetChannelPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutChannelPolicyParams: t.Object({ ChannelName: t.String() }),
  PutChannelPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutChannelPolicyBody: t.Object({
    Policy: t.String({
      description: 'Adds an IAM role that determines the permissions of your channel.',
    }),
  }),
  DeleteChannelPolicyParams: t.Object({ ChannelName: t.String() }),
  DeleteChannelPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetChannelScheduleParams: t.Object({ ChannelName: t.String() }),
  GetChannelScheduleQuery: t.Object({
    durationMinutes: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetChannelScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartChannelParams: t.Object({ ChannelName: t.String() }),
  StartChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopChannelParams: t.Object({ ChannelName: t.String() }),
  StopChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ChannelModel = {
  [k in keyof typeof ChannelModel]: UnwrapSchema<(typeof ChannelModel)[k]>
}
