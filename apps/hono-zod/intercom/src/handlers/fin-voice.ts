import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema, RegisterFinVoiceCallRequestSchema } from '../components'

export const finVoiceHandler = new Hono()
  .post(
    '/fin_voice/register',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', RegisterFinVoiceCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/collect/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/external_id/:external_id',
    sValidator('param', z.object({ external_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/phone_number/:phone_number',
    sValidator('param', z.object({ phone_number: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/conversation/:conversation_id',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
