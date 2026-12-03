import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const keyRouter = t.router({
  postKey: t.procedure
    .output(
      type({
        'secret?': type('string').describe('revoke key'),
        'status?': type('string').describe('registered'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKey: t.procedure
    .input(type({ email: 'string', phone: 'string', 'code?': 'string' }))
    .output(type({ 'status?': type('string').describe('pending or done') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeyPK: t.procedure
    .input(type({ PK: 'string' }))
    .output(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': 'string',
        'sub?': type('string').describe('base64safe encoded public signing key'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeyPK: t.procedure
    .input(type({ PK: 'string' }))
    .output(type({ 'status?': type('string').describe('confirmed') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeyPK: t.procedure
    .input(type({ PK: 'string' }))
    .output(type({ 'status?': type('string').describe('confirmed') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeyPK: t.procedure
    .input(type({ PK: 'string', secret: 'string' }))
    .output(type({ 'status?': type('string').describe('done') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headKeyPK: t.procedure.input(type({ PK: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
