import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const casesRouter = t.router({
  getCases: t.procedure.output(type(ExportCaseModelSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCases: t.procedure
    .input(ExportCaseCreateBodySchema)
    .output(ExportCaseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseId: t.procedure
    .input(type({ case_id: 'string' }))
    .output(ExportCaseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCasesCaseId: t.procedure
    .input(type({ case_id: 'string', 'delete_exports?': 'boolean' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCasesCaseId: t.procedure
    .input(
      type({
        case_id: 'string',
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe('Updated friendly name of the export case'),
        'description?': type('string | null').describe('Updated description of the export case'),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseIdDownload: t.procedure
    .input(type({ case_id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
