import { t, type UnwrapSchema } from 'elysia'
import { DocumentDownloadSchema, ExceptionSchema } from '../../components/schemas'

export const CasedocumentdownloadModel = {
  getCaseDocumentDownloadByIdParams: t.Object({
    caseDocumentId: t.String({ minLength: 18, maxLength: 18 }),
  }),
  getCaseDocumentDownloadByIdQuery: t.Object({
    isPreviewDocument: t.Optional(t.Boolean({ default: false })),
  }),
  getCaseDocumentDownloadByIdResponse200: t.Union([DocumentDownloadSchema, ExceptionSchema]),
} as const

export type CasedocumentdownloadModel = {
  [k in keyof typeof CasedocumentdownloadModel]: UnwrapSchema<(typeof CasedocumentdownloadModel)[k]>
}
