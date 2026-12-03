import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExportCsvRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      type({
        registrierkasseUuid: 'string',
        'before?': 'string',
        'after?': 'string',
        'posten?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep131RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(type({ registrierkasseUuid: 'string', 'before?': 'string', 'after?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep7RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(type({ registrierkasseUuid: 'string', 'before?': 'string', 'after?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportGobdRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(type({ registrierkasseUuid: 'string', 'before?': 'string', 'after?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportHtmlBelegeBelegUuid: t.procedure.input(type({ belegUuid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportPdfBelegeBelegUuid: t.procedure.input(type({ belegUuid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportQrBelegeBelegUuid: t.procedure.input(type({ belegUuid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportThermalPrintBelegeBelegUuid: t.procedure
    .input(
      type({
        belegUuid: 'string',
        'qr?': 'boolean',
        'width?': 'number.integer',
        'dialect?': "'escpos' | 'escposlite' | 'star' | 'text'",
        'encoding?': "'raw' | 'base64'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportXlsRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(type({ registrierkasseUuid: 'string', 'before?': 'string', 'after?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
