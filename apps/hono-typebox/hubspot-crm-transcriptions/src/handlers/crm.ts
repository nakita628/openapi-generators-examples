import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CompletedThirdPartyCallRequestSchema, TranscriptCreateRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    tbValidator('json', CompletedThirdPartyCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/transcripts',
    tbValidator('json', TranscriptCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    tbValidator('param', Type.Object({ transcriptId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    tbValidator('param', Type.Object({ transcriptId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
