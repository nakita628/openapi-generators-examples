import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const stopwordsRouter = t.router({
  getStopwords: t.procedure.output(StopwordsSetsRetrieveAllSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStopwordsSetId: t.procedure
    .input(type({ setId: 'string' }))
    .output(StopwordsSetRetrieveSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStopwordsSetId: t.procedure
    .input(type({ setId: 'string', stopwords: 'string[]', 'locale?': 'string' }))
    .output(StopwordsSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStopwordsSetId: t.procedure
    .input(type({ setId: 'string' }))
    .output(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
