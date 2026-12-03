import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GraphExportRequestSchema,
  GraphExportResponseSchema,
  ResourceExportRequestSchema,
  ResourceExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsGraph: t.procedure
    .input(type({ 'data?': GraphExportRequestSchema }))
    .output(type({ 'data?': GraphExportResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsResource: t.procedure
    .input(type({ 'data?': ResourceExportRequestSchema }))
    .output(type({ 'data?': ResourceExportResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
