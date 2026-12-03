import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/by_phone_number/:phone_number/actions/verify',
    sValidator(
      'param',
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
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
      v.object({
        verification_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
