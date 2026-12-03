import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const tetcrRouter = t.router({
  postTetcrCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          rollno: type('string').describe('Roll No'),
          year_month: type('string').describe('Year-Month'),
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
