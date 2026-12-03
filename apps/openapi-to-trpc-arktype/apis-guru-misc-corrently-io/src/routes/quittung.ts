import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const quittungRouter = t.router({
  postQuittungCommit: t.procedure
    .input(type({ 'account?': 'string' }))
    .output(
      type('string').describe(
        'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungCreate: t.procedure
    .input(type({ 'email?': 'string' }))
    .output(
      type('string').describe(
        "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungPrepare: t.procedure
    .input(type({ 'account?': 'string' }))
    .output(type('string').describe('All collected values for an account (eq. session).'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTse: t.procedure
    .input(type({ 'account?': 'string' }))
    .output(
      type({
        'data?': type('unknown').describe('JSON object that got signed by TSE.'),
        'publickey?': type('string').describe('Public Key of TSE'),
        'raw?': type('string').describe(
          'Datastring of JSON Object as it got used to create signature.',
        ),
        'signature?': type('string').describe(
          'Resulting signature by signing raw datastring using private key of TSE.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsedata: t.procedure.input(type({ 'account?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuittungTsesignature: t.procedure.input(type({ 'account?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuittungZugferd: t.procedure.input(type({ 'account?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
