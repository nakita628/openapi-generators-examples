import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataflowEdgeSchema,
  GetMissionProfileResponseSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  ListMissionProfilesResponseSchema,
  MissionProfileIdResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const missionprofileRouter = t.router({
  getMissionprofile: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListMissionProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMissionprofile: t.procedure
    .input(
      type({
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        ),
        dataflowEdges: type(type(DataflowEdgeSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        minimumViableContactDurationSeconds: type(
          'number.integer >= 1 & number.integer <= 21600',
        ).describe(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a mission profile.'),
        'streamsKmsKey?': type({
          'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
          'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
        }).describe('AWS Key Management Service (KMS) Key.'),
        'streamsKmsRole?': type('string').describe(
          'Role to use for encrypting streams with KMS key.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a mission profile.'),
        trackingConfigArn: type('string').describe('ARN of a tracking <code>Config</code>.'),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMissionprofileMissionProfileId: t.procedure
    .input(
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetMissionProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMissionprofileMissionProfileId: t.procedure
    .input(
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'dataflowEdges?': type(type(DataflowEdgeSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        'minimumViableContactDurationSeconds?': type(
          'number.integer >= 1 & number.integer <= 21600',
        ).describe(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
        'name?': type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a mission profile.'),
        'streamsKmsKey?': type({
          'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
          'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
        }).describe('AWS Key Management Service (KMS) Key.'),
        'streamsKmsRole?': type('string').describe(
          'Role to use for encrypting streams with KMS key.',
        ),
        'trackingConfigArn?': type('string').describe('ARN of a tracking <code>Config</code>.'),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMissionprofileMissionProfileId: t.procedure
    .input(
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
