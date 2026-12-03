import { t, type UnwrapSchema } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'

export const DocumentSubmissionsModel = {
  create_document_submissionResponse422: t.Array(ErrorModelSchema),
  show_document_submission_evidenceParams: t.Object({
    guid: t.String({ format: 'uuid' }),
    evidence_type: t.UnionEnum(['sending', 'clearing'], { default: 'sending' }),
  }),
} as const

export type DocumentSubmissionsModel = {
  [k in keyof typeof DocumentSubmissionsModel]: UnwrapSchema<(typeof DocumentSubmissionsModel)[k]>
}
