import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  VerifyVerificationCodeRequestSchema,
} from '../components'

export const verificationsHandler = new Hono()
  .get(
    '/verifications/by_phone_number/:phone_number',
    sValidator(
      'param',
      z.object({
        phone_number: z
          .string()
          .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/by_phone_number/:phone_number/actions/verify',
    sValidator(
      'param',
      z.object({
        phone_number: z
          .string()
          .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
      }),
    ),
    sValidator('json', VerifyVerificationCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verifications/call', sValidator('json', CreateVerificationRequestCallSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/verifications/flashcall',
    sValidator('json', CreateVerificationRequestFlashcallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verifications/psd2', sValidator('json', CreateVerificationRequestPSD2Schema), (c) => { throw new Error('Not implemented') })
  .post('/verifications/sms', sValidator('json', CreateVerificationRequestSMSSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/verifications/whatsapp',
    sValidator('json', CreateVerificationRequestWhatsappSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verifications/:verification_id',
    sValidator(
      'param',
      z.object({
        verification_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
