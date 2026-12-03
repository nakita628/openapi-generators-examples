import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({ phone_number: type('string').describe('+E164 formatted phone number.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/by_phone_number/:phone_number/actions/verify',
    sValidator(
      'param',
      type({ phone_number: type('string').describe('+E164 formatted phone number.') }),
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
    sValidator('param', type({ verification_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
