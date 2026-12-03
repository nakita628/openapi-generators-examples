import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ScriptCborSchema,
  ScriptDatumCborSchema,
  ScriptDatumSchema,
  ScriptJsonSchema,
  ScriptRedeemersSchema,
  ScriptSchema,
  ScriptUtxosSchema,
  ScriptsSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScripts: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ScriptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHash: t.procedure
    .input(type({ script_hash: 'string' }))
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashJson: t.procedure
    .input(type({ script_hash: 'string' }))
    .output(ScriptJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashCbor: t.procedure
    .input(type({ script_hash: 'string' }))
    .output(ScriptCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashRedeemers: t.procedure
    .input(
      type({
        script_hash: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ScriptRedeemersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptHashUtxos: t.procedure
    .input(
      type({
        script_hash: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ScriptUtxosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsDatumDatumHash: t.procedure
    .input(type({ datum_hash: 'string' }))
    .output(ScriptDatumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsDatumDatumHashCbor: t.procedure
    .input(type({ datum_hash: 'string' }))
    .output(ScriptDatumCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
