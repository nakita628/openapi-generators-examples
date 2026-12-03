import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IamApiKeyCreatedSchema, IamApiKeySchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure.output(type({ 'api-keys?': type(IamApiKeySchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKey: t.procedure
    .input(
      type({
        'role-id': type('string.uuid').describe('IAM API Key Role ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM API Key Name'),
      }),
    )
    .output(IamApiKeyCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyId: t.procedure
    .input(type({ id: 'string' }))
    .output(IamApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyId: t.procedure
    .input(type({ id: 'string' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
