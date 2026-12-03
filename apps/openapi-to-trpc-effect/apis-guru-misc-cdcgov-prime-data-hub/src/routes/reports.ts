import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  postReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client: Schema.String,
          option: Schema.optionalKey(
            Schema.Literals([
              'ValidatePayload',
              'CheckConnections',
              'SendImmediately',
              'SkipSend',
              'SkipInvalidItems',
            ]),
          ),
          default: Schema.optionalKey(Schema.Array(Schema.String)),
          routeTo: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
