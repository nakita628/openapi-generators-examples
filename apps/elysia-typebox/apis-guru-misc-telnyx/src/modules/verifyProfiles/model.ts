import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const VerifyProfilesModel = {
  listVerifyProfilesQuery: t.Object({
    'filter[name]': t.Optional(
      t.String({ title: 'filter[name]', description: 'Optional filter for profile names.' }),
    ),
    'page[size]': t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'page[size]', default: 25 }),
    ),
    'page[number]': t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'page[number]', default: 1 }),
    ),
  }),
  createVerifyProfileBody: t.Object(
    {
      call: t.Optional(CreateVerifyProfileCallRequestSchema),
      flashcall: t.Optional(CreateVerifyProfileFlashcallRequestSchema),
      language: t.Optional(t.String({ example: 'en-US' })),
      name: t.String({ example: 'Test Profile' }),
      psd2: t.Optional(CreateVerifyProfilePSD2RequestSchema),
      sms: t.Optional(CreateVerifyProfileSMSRequestSchema),
      webhook_failover_url: t.Optional(
        t.String({ example: 'http://example.com/webhook/failover' }),
      ),
      webhook_url: t.Optional(t.String({ example: 'http://example.com/webhook' })),
      whatsapp: t.Optional(CreateVerifyProfileWhatsappRequestSchema),
    },
    { title: 'Create Verify Profile Request' },
  ),
  retrieveVerifyProfileParams: t.Object({
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
    }),
  }),
  deleteVerifyProfileParams: t.Object({
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
    }),
  }),
  updateVerifyProfileParams: t.Object({
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
    }),
  }),
  updateVerifyProfileBody: t.Object(
    {
      call: t.Optional(UpdateVerifyProfileCallRequestSchema),
      flashcall: t.Optional(UpdateVerifyProfileFlashcallRequestSchema),
      language: t.Optional(t.String({ example: 'en-US' })),
      name: t.Optional(t.String({ example: 'Test Profile' })),
      psd2: t.Optional(UpdateVerifyProfilePSD2RequestSchema),
      sms: t.Optional(UpdateVerifyProfileSMSRequestSchema),
      webhook_failover_url: t.Optional(
        t.String({ example: 'http://example.com/webhook/failover' }),
      ),
      webhook_url: t.Optional(t.String({ example: 'http://example.com/webhook' })),
      whatsapp: t.Optional(UpdateVerifyProfileWhatsappRequestSchema),
    },
    { title: 'Update Verify Profile Request' },
  ),
} as const

export type VerifyProfilesModel = {
  [k in keyof typeof VerifyProfilesModel]: UnwrapSchema<(typeof VerifyProfilesModel)[k]>
}
