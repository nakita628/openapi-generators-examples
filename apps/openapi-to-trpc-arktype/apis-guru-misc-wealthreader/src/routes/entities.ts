import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntitiesSchema, EntityDataSchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure.output(type(EntitiesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEntities: t.procedure.output(type(EntityDataSchema).array()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
