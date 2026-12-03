import { Hono } from 'hono'
import {
  postCrmExtensionsCalling202609InboundCallHandler,
  postCrmExtensionsCalling202609TranscriptsHandler,
  getCrmExtensionsCalling202609TranscriptsTranscriptIdHandler,
  deleteCrmExtensionsCalling202609TranscriptsTranscriptIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    postCrmExtensionsCalling202609InboundCallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/calling/2026-09/transcripts',
    postCrmExtensionsCalling202609TranscriptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    getCrmExtensionsCalling202609TranscriptsTranscriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    deleteCrmExtensionsCalling202609TranscriptsTranscriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
