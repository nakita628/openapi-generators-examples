import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
