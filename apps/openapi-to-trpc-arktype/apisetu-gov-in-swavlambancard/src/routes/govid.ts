import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const govidRouter = t.router({
  postGovidCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          CERT_NO: type('string').describe('CERTIFICATE NO'),
          FullName: type('string').describe('Full name'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
