import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const webauthnRouter = t.router({
  postWebauthnCreate: t.procedure
    .input(WebauthnCreateBodySchema)
    .output(WebauthnCreatedCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebauthnList: t.procedure
    .input(type({ 'rp_id?': 'string', 'item_id?': 'number.integer >= 1' }))
    .output(type(WebauthnCredentialSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebauthnAssert: t.procedure
    .input(WebauthnAssertBodySchema)
    .output(WebauthnAssertionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebauthnDelete: t.procedure
    .input(type({ id: 'number.integer >= 1' }))
    .output(type({ 'error?': 'boolean', 'id?': 'number.integer', 'item_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
