import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

const t = initTRPC.create()

export const ror1bRouter = t.router({
  postRor1bCertificate: t.procedure
    .input(
      type({
        'certificateParameters?': type({
          khatano: type('string').describe('Khata No.'),
          level1: type('string').describe('District'),
          level2: type('string').describe('Tahasil'),
          level3: type('string').describe('Village'),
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
