import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
} from '../components'

const t = initTRPC.create()

export const agreementAcceptancesRouter = t.router({
  getAgreementAcceptances: t.procedure
    .input(
      type({
        '$search?': 'string',
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementAcceptances: t.procedure
    .input(MicrosoftGraphAgreementAcceptanceSchema)
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({
        'agreementAcceptance-id': 'string',
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(type({ 'agreementAcceptance-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({ 'agreementAcceptance-id': 'string', body: MicrosoftGraphAgreementAcceptanceSchema }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
