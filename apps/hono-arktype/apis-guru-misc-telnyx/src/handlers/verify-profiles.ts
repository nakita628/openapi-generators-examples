import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
} from '../components'

export const verifyProfilesHandler = new Hono()
  .get(
    '/verify_profiles',
    sValidator(
      'query',
      type({
        'filter[name]?': type('string').describe('Optional filter for profile names.'),
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page[number]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify_profiles',
    sValidator(
      'json',
      type({
        'call?': CreateVerifyProfileCallRequestSchema,
        'flashcall?': CreateVerifyProfileFlashcallRequestSchema,
        'language?': 'string',
        name: 'string',
        'psd2?': CreateVerifyProfilePSD2RequestSchema,
        'sms?': CreateVerifyProfileSMSRequestSchema,
        'webhook_failover_url?': 'string',
        'webhook_url?': 'string',
        'whatsapp?': CreateVerifyProfileWhatsappRequestSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verify_profiles/:verify_profile_id',
    sValidator('param', type({ verify_profile_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/verify_profiles/:verify_profile_id',
    sValidator('param', type({ verify_profile_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/verify_profiles/:verify_profile_id',
    sValidator('param', type({ verify_profile_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'call?': UpdateVerifyProfileCallRequestSchema,
        'flashcall?': UpdateVerifyProfileFlashcallRequestSchema,
        'language?': 'string',
        'name?': 'string',
        'psd2?': UpdateVerifyProfilePSD2RequestSchema,
        'sms?': UpdateVerifyProfileSMSRequestSchema,
        'webhook_failover_url?': 'string',
        'webhook_url?': 'string',
        'whatsapp?': UpdateVerifyProfileWhatsappRequestSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
