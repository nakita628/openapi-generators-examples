import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const camRouter = t.router({
  getCamActivity: t.procedure
    .input(type({ 'title?': 'string', 'contributor?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamInstanceId: t.procedure
    .input(type({ id: 'string', 'title?': 'string', 'contributor?': 'string' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamInstances: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamModel: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamModelContributors: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamModelProperties: t.procedure
    .input(type({ 'title?': 'string', 'contributor?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelPropertyValues: t.procedure
    .input(type({ 'title?': 'string', 'contributor?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelQuery: t.procedure
    .input(type({ 'title?': 'string', 'contributor?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCamModelId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCamPhysicalInteraction: t.procedure
    .input(type({ 'title?': 'string', 'contributor?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
