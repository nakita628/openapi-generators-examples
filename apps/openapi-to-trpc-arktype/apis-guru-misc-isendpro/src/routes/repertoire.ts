import { initTRPC, TRPCError } from '@trpc/server'
import {
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifrequestSchema,
} from '../components'

const t = initTRPC.create()

export const repertoireRouter = t.router({
  putRepertoire: t.procedure
    .input(REPERTOIREmodifrequestSchema)
    .output(REPERTOIREmodifreponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepertoire: t.procedure
    .input(REPERTOIREcreaterequestSchema)
    .output(REPERTOIREcreatereponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
