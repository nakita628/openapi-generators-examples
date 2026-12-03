import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AckResponseSchema,
  CheckinResponseSchema,
  DiagnosticsEventSchema,
  EnrollRequestSchema,
  EnrollResponseSchema,
  GenericEventSchema,
  InputEventSchema,
  StatusResponseSchema,
  UpgradeDetailsSchema,
  UpgradeEventSchema,
  UpgradeInformationSchema,
  UploadBeginRequestSchema,
  UploadBeginResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiStatus: t.procedure.output(StatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFleetAgentsEnroll: t.procedure
    .input(EnrollRequestSchema)
    .output(EnrollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdCheckin: t.procedure
    .input(
      type({
        id: 'string',
        status: type("'online' | 'error' | 'degraded' | 'starting' | 'disconnected'").describe(
          'The agent state, inferred from agent control protocol states.',
        ),
        message: type('string').describe(
          'State message, may be overridden or use the error message of a failing component.',
        ),
        'ack_token?': type('string').describe(
          'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
        ),
        'local_metadata?': type('string').describe(
          'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
        ),
        'components?': type('string').describe(
          'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
        ),
        'poll_timeout?': type(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ).describe(
          "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
        ),
        'upgrade_details?': UpgradeDetailsSchema,
        'agent_policy_id?': type('string').describe(
          'The ID of the policy that the agent is currently running.\n',
        ),
        'policy_revision_idx?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The revision of the policy that the agent is currently running.\n'),
        'upgrade?': UpgradeInformationSchema,
      }),
    )
    .output(CheckinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAcks: t.procedure
    .input(
      type({
        id: 'string',
        events: type(
          type(type(type(GenericEventSchema).or(UpgradeEventSchema)).or(DiagnosticsEventSchema)).or(
            InputEventSchema,
          ),
        ).array(),
      }),
    )
    .output(AckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetArtifactsIdSha2: t.procedure
    .input(type({ id: 'string', sha2: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploads: t.procedure
    .input(UploadBeginRequestSchema)
    .output(UploadBeginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFleetUploadsIdChunkNum: t.procedure
    .input(type({ id: 'string', chunkNum: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetUploadsId: t.procedure
    .input(
      type({
        id: 'string',
        transithash: type({ sha256: type('string').describe('SHA256 hash') }).describe(
          'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
        ),
      }),
    )
    .output(type({ 'status?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFleetFileId: t.procedure.input(type({ id: 'string', 'source?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAgentsUpgradesMajorMinorPatchPgpPublicKey: t.procedure
    .input(type({ major: 'number.integer', minor: 'number.integer', patch: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFleetAgentsIdAuditUnenroll: t.procedure
    .input(
      type({
        id: 'string',
        reason: type("'uninstall' | 'orphaned' | 'key_revoked' | 'migrated'").describe(
          'The unenroll reason',
        ),
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
