import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TeamTalentSchema } from '../components'

const t = initTRPC.create()

export const talentRouter = t.router({
  getTalent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2015)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamTalentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
