import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const certificateBasedAuthConfigurationRouter = t.router({
  getCertificateBasedAuthConfiguration: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'certificateAuthorities' | 'certificateAuthorities desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'certificateAuthorities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateBasedAuthConfiguration: t.procedure
    .input(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificateBasedAuthConfigurationCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      type({
        'certificateBasedAuthConfiguration-id': 'string',
        '$select?': type("'id' | 'certificateAuthorities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(type({ 'certificateBasedAuthConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      type({
        'certificateBasedAuthConfiguration-id': 'string',
        body: MicrosoftGraphCertificateBasedAuthConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
