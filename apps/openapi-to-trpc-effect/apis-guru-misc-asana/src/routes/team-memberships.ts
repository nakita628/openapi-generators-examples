import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(TeamMembershipCompactSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
