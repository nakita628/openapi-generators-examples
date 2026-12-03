import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CompletedThirdPartyCallRequestSchema, TranscriptCreateRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    sValidator('json', CompletedThirdPartyCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/transcripts',
    sValidator('json', TranscriptCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    sValidator('param', z.object({ transcriptId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    sValidator('param', z.object({ transcriptId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
