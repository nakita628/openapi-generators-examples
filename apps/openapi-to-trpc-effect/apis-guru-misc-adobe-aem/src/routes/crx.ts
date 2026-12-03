import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InstallStatusSchema } from '../components'

const t = initTRPC.create()

export const crxRouter = t.router({
  postCrxExplorerUiSetpasswordJsp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ old: Schema.String, plain: Schema.String, verify: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrInstallstatusJsp: t.procedure
    .output(Schema.toStandardSchemaV1(InstallStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrxPackmgrServiceJsp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cmd: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrxPackmgrServiceJsonPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          cmd: Schema.String,
          groupName: Schema.optionalKey(Schema.String),
          packageName: Schema.optionalKey(Schema.String),
          packageVersion: Schema.optionalKey(Schema.String),
          _charset_: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
          recursive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrServiceScriptHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrUpdateJsp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String,
          packageName: Schema.String,
          version: Schema.String,
          path: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          _charset_: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxServerCrxDefaultJcrRoot1Json: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
