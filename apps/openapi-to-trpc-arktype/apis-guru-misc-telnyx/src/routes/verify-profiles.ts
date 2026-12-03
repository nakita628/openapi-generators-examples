import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  ListVerifyProfilesResponseSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
  VerifyProfileResponseDataWrapperSchema,
} from '../components'

const t = initTRPC.create()

export const verifyProfilesRouter = t.router({
  getVerifyProfiles: t.procedure
    .input(
      type({
        'filter[name]?': type('string').describe('Optional filter for profile names.'),
        'page[size]?': 'number.integer',
        'page[number]?': 'number.integer',
      }),
    )
    .output(ListVerifyProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyProfiles: t.procedure
    .input(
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
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifyProfilesVerifyProfileId: t.procedure
    .input(type({ verify_profile_id: 'string.uuid' }))
    .output(VerifyProfileResponseDataWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVerifyProfilesVerifyProfileId: t.procedure
    .input(type({ verify_profile_id: 'string.uuid' }))
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVerifyProfilesVerifyProfileId: t.procedure
    .input(
      type({
        verify_profile_id: 'string.uuid',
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
    )
    .output(VerifyProfileResponseDataWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
