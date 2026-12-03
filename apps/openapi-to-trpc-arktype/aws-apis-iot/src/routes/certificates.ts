import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateCertificateFromCsrResponseSchema,
  DescribeCertificateResponseSchema,
  ListCertificatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificatesRouter = t.router({
  getCertificates: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'isAscendingOrder?': 'boolean',
      }),
    )
    .output(ListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificates: t.procedure
    .input(
      type({
        'setAsActive?': 'boolean',
        certificateSigningRequest: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The certificate signing request (CSR).'),
      }),
    )
    .output(CreateCertificateFromCsrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificatesCertificateId: t.procedure
    .input(
      type({
        certificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      }),
    )
    .output(DescribeCertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificatesCertificateId: t.procedure
    .input(
      type({
        certificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        'forceDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCertificatesCertificateIdNewStatus: t.procedure
    .input(
      type({
        certificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        newStatus:
          "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
