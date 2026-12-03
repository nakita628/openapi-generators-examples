import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  postCertificateRegister: t.procedure
    .input(
      type({
        'setAsActive?': 'boolean',
        certificatePem: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The PEM of a certificate.'),
        'caCertificatePem?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The PEM of a certificate.'),
        'status?': type(
          "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
        ).describe(
          'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
        ),
      }),
    )
    .output(RegisterCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateRegisterNoCa: t.procedure
    .input(
      type({
        certificatePem: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The PEM of a certificate.'),
        'status?': type(
          "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
        ).describe('The status of the register certificate request.'),
      }),
    )
    .output(RegisterCertificateWithoutCAResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
