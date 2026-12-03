import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const nlSearchModelsRouter = t.router({
  getNlSearchModels: t.procedure.output(type(NLSearchModelSchemaSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNlSearchModels: t.procedure
    .input(NLSearchModelCreateSchemaSchema)
    .output(NLSearchModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlSearchModelsModelId: t.procedure
    .input(type({ modelId: 'string' }))
    .output(NLSearchModelSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNlSearchModelsModelId: t.procedure
    .input(type({ modelId: 'string', body: NLSearchModelCreateSchemaSchema }))
    .output(NLSearchModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNlSearchModelsModelId: t.procedure
    .input(type({ modelId: 'string' }))
    .output(NLSearchModelDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
