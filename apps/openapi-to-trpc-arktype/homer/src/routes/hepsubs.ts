import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HepsubListResponseSchema,
  HepsubResponseSchema,
  HepsubSchemaSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const hepsubsRouter = t.router({
  getHepsubs: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[profile]?': 'string',
        'filter[hepid]?': 'number.integer',
        'filter[hep_alias]?': 'string',
      }),
    )
    .output(HepsubListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHepsubs: t.procedure
    .input(HepsubSchemaSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHepsubsHepsubId: t.procedure
    .input(type({ hepsubId: 'string' }))
    .output(HepsubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHepsubsHepsubId: t.procedure
    .input(
      type({
        hepsubId: 'string',
        'guid?': 'string',
        'profile?': 'string',
        'hepid?': 'number.integer',
        'hep_alias?': 'string',
        'version?': 'number.integer',
        'mapping?': type({}),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHepsubsHepsubId: t.procedure.input(type({ hepsubId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
