import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  HepScriptUpsertSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScripts: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'filter[profile]?': 'string',
        'filter[type]?': 'string',
      }),
    )
    .output(HepScriptListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScripts: t.procedure
    .input(HepScriptUpsertSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptId: t.procedure
    .input(type({ scriptId: 'string' }))
    .output(HepScriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsScriptId: t.procedure
    .input(
      type({
        scriptId: 'string',
        'guid?': 'string',
        'profile?': 'string',
        'hep_alias?': 'string',
        'type?': 'string',
        'hepid?': 'number.integer',
        'status?': 'boolean',
        'script?': 'string',
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsScriptId: t.procedure.input(type({ scriptId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
