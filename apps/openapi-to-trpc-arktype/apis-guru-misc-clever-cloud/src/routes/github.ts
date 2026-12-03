import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

const t = initTRPC.create()

export const githubRouter = t.router({
  getGithub: t.procedure.output(TransactionIdSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubApplications: t.procedure.output(type(ApplicationSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubCallback: t.procedure
    .input(
      type({
        'code?': 'string',
        'state?': 'string',
        'error?': 'string',
        'error_description?': 'string',
        'error_uri?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubKeys: t.procedure.output(type(KeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLink: t.procedure
    .input(type({ 'transactionId?': 'string', 'redirectUrl?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGithubLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLogin: t.procedure
    .input(type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubRedeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubSignup: t.procedure
    .input(type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubSignup: t.procedure
    .input(
      type({
        'transactionId?': 'string',
        'name?': 'string',
        'otherId?': 'string',
        'otherEmail?': 'string',
        'password?': 'string',
        'autoLink?': 'string',
        'terms?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubUsername: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
