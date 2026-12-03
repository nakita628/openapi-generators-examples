import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v7Router = t.router({
  putV7Certs: t.procedure
    .input(
      type({
        'teamId?': 'string',
        ca: type('string').describe('The certificate authority'),
        cert: type('string').describe('The certificate'),
        key: type('string').describe('The certificate key'),
        'skipValidation?': type('boolean').describe('Skip validation of the certificate'),
      }),
    )
    .output(
      type({
        autoRenew: 'boolean',
        cns: 'string[]',
        createdAt: 'number',
        expiresAt: 'number',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV7Certs: t.procedure
    .input(
      type({
        'teamId?': 'string',
        'cns?': type('string[]').describe('The common names the cert should be issued for'),
      }),
    )
    .output(
      type({
        autoRenew: 'boolean',
        cns: 'string[]',
        createdAt: 'number',
        expiresAt: 'number',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV7CertsId: t.procedure
    .input(type({ id: type('string').describe('The cert id'), 'teamId?': 'string' }))
    .output(
      type({
        autoRenew: 'boolean',
        cns: 'string[]',
        createdAt: 'number',
        expiresAt: 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV7CertsId: t.procedure
    .input(type({ id: type('string').describe('The cert id to remove'), 'teamId?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
