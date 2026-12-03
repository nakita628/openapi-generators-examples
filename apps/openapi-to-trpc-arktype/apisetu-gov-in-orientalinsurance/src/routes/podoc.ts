import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const podocRouter = t.router({
  postPodocCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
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
