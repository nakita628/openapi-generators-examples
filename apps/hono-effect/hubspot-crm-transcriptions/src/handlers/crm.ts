import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CompletedThirdPartyCallRequestSchema, TranscriptCreateRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    sValidator('json', Schema.toStandardSchemaV1(CompletedThirdPartyCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/transcripts',
    sValidator('json', Schema.toStandardSchemaV1(TranscriptCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transcriptId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/transcripts/:transcriptId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transcriptId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
