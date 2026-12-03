import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema } from '../components'

const t = initTRPC.create()

export const SchemasRouter = t.router({
  getSchemas: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchemasDtoDataType: t.procedure
    .input(type({ DtoDataType: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
