import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const mbcerRouter = t.router({
  postMbcerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          CertType: type('string').describe('Type of Certificate'),
          FullName: type('string').describe('Full name'),
          Membership_No: type('string').describe('Membership No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
