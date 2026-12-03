import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        phone_number: Type.String({
          description: '+E164 formatted phone number.',
          examples: ['+13035551234'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/by_phone_number/:phone_number/actions/verify',
    tbValidator(
      'param',
      Type.Object({
        phone_number: Type.String({
          description: '+E164 formatted phone number.',
          examples: ['+13035551234'],
        }),
      }),
    ),
    tbValidator('json', VerifyVerificationCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verifications/call', tbValidator('json', CreateVerificationRequestCallSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/verifications/flashcall',
    tbValidator('json', CreateVerificationRequestFlashcallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verifications/psd2', tbValidator('json', CreateVerificationRequestPSD2Schema), (c) => { throw new Error('Not implemented') })
  .post('/verifications/sms', tbValidator('json', CreateVerificationRequestSMSSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/verifications/whatsapp',
    tbValidator('json', CreateVerificationRequestWhatsappSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verifications/:verification_id',
    tbValidator(
      'param',
      Type.Object({
        verification_id: Type.String({
          format: 'uuid',
          examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
