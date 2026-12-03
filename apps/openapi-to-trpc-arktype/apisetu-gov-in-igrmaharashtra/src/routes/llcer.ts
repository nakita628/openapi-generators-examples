import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const llcerRouter = t.router({
  postLlcerCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          UDF1: type('string').describe('Document SRO'),
          UDF2: type('string').describe('Document Number'),
          UDF3: type('string').describe('Document Year'),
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
