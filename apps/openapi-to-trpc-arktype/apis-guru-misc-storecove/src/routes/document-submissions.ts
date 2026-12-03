import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  DocumentSubmissionSchema,
} from '../components'

const t = initTRPC.create()

export const documentSubmissionsRouter = t.router({
  postDocumentSubmissions: t.procedure
    .input(DocumentSubmissionSchema)
    .output(DocumentSubmissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentSubmissionsGuidEvidenceEvidenceType: t.procedure
    .input(type({ guid: 'string.uuid', evidence_type: "'sending' | 'clearing'" }))
    .output(DocumentSubmissionEvidenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
