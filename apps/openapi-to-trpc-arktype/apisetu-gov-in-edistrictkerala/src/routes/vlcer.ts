import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const vlcerRouter = t.router({
  postVlcerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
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
