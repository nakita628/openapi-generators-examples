import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentDownloadSchema, ExceptionSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentDownloadRouter = t.router({
  getCaseDocumentDownloadCaseDocumentId: t.procedure
    .input(
      type({
        caseDocumentId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'isPreviewDocument?': 'boolean',
      }),
    )
    .output(type(DocumentDownloadSchema).or(ExceptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
