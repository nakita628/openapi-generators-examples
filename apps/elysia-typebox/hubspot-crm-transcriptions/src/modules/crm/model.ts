import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmExtensionsCalling202609TranscriptsTranscriptIdCrmExtensionsCalling202603TranscriptsTranscriptIdParams:
    t.Object({ transcriptId: t.String({ example: null }) }),
  deleteCrmExtensionsCalling202609TranscriptsTranscriptIdCrmExtensionsCalling202603TranscriptsTranscriptIdParams:
    t.Object({ transcriptId: t.String({ example: null }) }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
