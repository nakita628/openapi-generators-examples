import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ColorSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabelsId: t.procedure.input(type({ id: TrelloIDSchema, 'fields?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLabelsId: t.procedure
    .input(type({ id: TrelloIDSchema, 'name?': 'string', 'color?': ColorSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsId: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLabelsIdField: t.procedure
    .input(type({ id: 'string', field: "'color' | 'name'", value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(type({ name: 'string', color: ColorSchema, idBoard: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
