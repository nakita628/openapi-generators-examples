import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const scopeRouter = t.router({
  postScope: t.procedure
    .input(type({ 'test?': 'number.integer' }))
    .output(
      type({
        'job?': type('string').describe('20-character ID'),
        'status?': type('string').describe('waiting'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopeJob: t.procedure
    .input(type({ job: 'string' }))
    .output(
      type({
        'exp?': 'number.integer',
        'field?': 'string',
        'sub?': type('string').describe('base64safe encoded public signing key'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScopeJob: t.procedure.input(type({ job: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postScopeJob: t.procedure
    .input(type({ job: 'string' }))
    .output(type({ 'status?': type('string').describe('confirmed') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopeJob: t.procedure
    .input(type({ job: 'string' }))
    .output(type({ 'status?': type('string').describe('done') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headScopeJob: t.procedure.input(type({ job: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
