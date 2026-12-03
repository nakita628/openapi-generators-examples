import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'filter[name]': z
          .string()
          .meta({ description: 'Optional filter for profile names.' })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify_profiles',
    sValidator(
      'json',
      z.object({
        call: CreateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: CreateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z.string().meta({ examples: ['Test Profile'] }),
        psd2: CreateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: CreateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: CreateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verify_profiles/:verify_profile_id',
    sValidator(
      'param',
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/verify_profiles/:verify_profile_id',
    sValidator(
      'param',
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/verify_profiles/:verify_profile_id',
    sValidator(
      'param',
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        call: UpdateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: UpdateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Test Profile'] })
          .exactOptional(),
        psd2: UpdateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: UpdateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: UpdateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
