import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderRequestSchema,
} from '../components'

const t = initTRPC.create()

export const caseDocumentOrderRouter = t.router({
  putCaseDocumentOrder: t.procedure
    .input(CaseDocumentOrderRequestSchema)
    .output(CaseDocumentOrderCallbackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacks: t.procedure
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        'status?': "'IN_PROGRESS' | 'COMPLETE' | 'FAILURE'",
        'pageNumber?': 'number.integer >= 1',
      }),
    )
    .output(CaseDocumentOrderCallbackListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId: t.procedure
    .input(
      type({
        caseDocumentOrderCallbackId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseDocumentOrderCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
