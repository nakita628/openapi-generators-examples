import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const skcerRouter = t.router({
  postSkcerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          COURSE_NO: type('string').describe('CERTIFICATE NO'),
          FullName: type('string').describe('Full name'),
          certificate_type: type('string').describe('CERTIFICATE TYPE'),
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
