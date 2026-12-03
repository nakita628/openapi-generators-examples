import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const cocerRouter = t.router({
  postCocerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          cert_type: type('string').describe('cert_type'),
          company_name: type('string').describe('company_name'),
          reg_no: type('string').describe('reg_no'),
          sector: type('string').describe('sector'),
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
