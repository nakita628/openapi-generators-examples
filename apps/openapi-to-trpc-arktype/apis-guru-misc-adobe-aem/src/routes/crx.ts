import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstallStatusSchema } from '../components'

const t = initTRPC.create()

export const crxRouter = t.router({
  postCrxExplorerUiSetpasswordJsp: t.procedure
    .input(type({ old: 'string', plain: 'string', verify: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrInstallstatusJsp: t.procedure.output(InstallStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrServiceJsp: t.procedure.input(type({ cmd: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrServiceJsonPath: t.procedure
    .input(
      type({
        path: 'string',
        cmd: 'string',
        'groupName?': 'string',
        'packageName?': 'string',
        'packageVersion?': 'string',
        '_charset_?': 'string',
        'force?': 'boolean',
        'recursive?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrServiceScriptHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrUpdateJsp: t.procedure
    .input(
      type({
        groupName: 'string',
        packageName: 'string',
        version: 'string',
        path: 'string',
        'filter?': 'string',
        '_charset_?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxServerCrxDefaultJcrRoot1Json: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
