import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  CreateVerificationResponseSchema,
  ListVerificationsResponseSchema,
  RetrieveVerificationResponseSchema,
  VerifyVerificationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerificationsByPhoneNumberPhoneNumber: t.procedure
    .input(type({ phone_number: type('string').describe('+E164 formatted phone number.') }))
    .output(ListVerificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsByPhoneNumberPhoneNumberActionsVerify: t.procedure
    .input(
      type({
        phone_number: type('string').describe('+E164 formatted phone number.'),
        code: type('string').describe('This is the code the user submits for verification.'),
      }),
    )
    .output(VerifyVerificationCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsCall: t.procedure
    .input(CreateVerificationRequestCallSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsFlashcall: t.procedure
    .input(CreateVerificationRequestFlashcallSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsPsd2: t.procedure
    .input(CreateVerificationRequestPSD2Schema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsSms: t.procedure
    .input(CreateVerificationRequestSMSSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsWhatsapp: t.procedure
    .input(CreateVerificationRequestWhatsappSchema)
    .output(CreateVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerificationsVerificationId: t.procedure
    .input(type({ verification_id: 'string.uuid' }))
    .output(RetrieveVerificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
