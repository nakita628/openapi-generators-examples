import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        'filter[name]': Type.Optional(
          Type.String({ description: 'Optional filter for profile names.' }),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify_profiles',
    tbValidator(
      'json',
      Type.Object({
        call: Type.Optional(CreateVerifyProfileCallRequestSchema),
        flashcall: Type.Optional(CreateVerifyProfileFlashcallRequestSchema),
        language: Type.Optional(Type.String({ examples: ['en-US'] })),
        name: Type.String({ examples: ['Test Profile'] }),
        psd2: Type.Optional(CreateVerifyProfilePSD2RequestSchema),
        sms: Type.Optional(CreateVerifyProfileSMSRequestSchema),
        webhook_failover_url: Type.Optional(
          Type.String({ examples: ['http://example.com/webhook/failover'] }),
        ),
        webhook_url: Type.Optional(Type.String({ examples: ['http://example.com/webhook'] })),
        whatsapp: Type.Optional(CreateVerifyProfileWhatsappRequestSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verify_profiles/:verify_profile_id',
    tbValidator(
      'param',
      Type.Object({
        verify_profile_id: Type.String({
          format: 'uuid',
          examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/verify_profiles/:verify_profile_id',
    tbValidator(
      'param',
      Type.Object({
        verify_profile_id: Type.String({
          format: 'uuid',
          examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/verify_profiles/:verify_profile_id',
    tbValidator(
      'param',
      Type.Object({
        verify_profile_id: Type.String({
          format: 'uuid',
          examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        call: Type.Optional(UpdateVerifyProfileCallRequestSchema),
        flashcall: Type.Optional(UpdateVerifyProfileFlashcallRequestSchema),
        language: Type.Optional(Type.String({ examples: ['en-US'] })),
        name: Type.Optional(Type.String({ examples: ['Test Profile'] })),
        psd2: Type.Optional(UpdateVerifyProfilePSD2RequestSchema),
        sms: Type.Optional(UpdateVerifyProfileSMSRequestSchema),
        webhook_failover_url: Type.Optional(
          Type.String({ examples: ['http://example.com/webhook/failover'] }),
        ),
        webhook_url: Type.Optional(Type.String({ examples: ['http://example.com/webhook'] })),
        whatsapp: Type.Optional(UpdateVerifyProfileWhatsappRequestSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
