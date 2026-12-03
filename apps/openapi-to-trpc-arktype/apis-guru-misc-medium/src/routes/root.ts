import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      type({
        'developer?': type('string').describe("Full name of the API's developer"),
        'documentation?': type('string').describe("Link to the Medium API's documentation"),
        'email?': type('string').describe('Email ID of the developer'),
        'linkedin?': type('string').describe('LinkedIn Page URL'),
        'name?': type('string').describe('Full name of the API'),
        'twitter?': type('string').describe('Twitter Profile URL'),
        'website?': type('string').describe("Link to the Medium API's website"),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
