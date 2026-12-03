import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  StatementGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPolicyEngineEvaluate: t.procedure
    .input(EvaluatePolicyRequestSchema)
    .output(type(PolicyActionGetResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPolicyEnginePolicies: t.procedure
    .output(type(PolicyGetResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPolicyEnginePoliciesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type(PolicyGetResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPolicyEnginePoliciesId: t.procedure
    .input(
      type({
        id: 'string',
        description: type('string').describe(
          'Policy description. This description is only for internal use of identification',
        ),
        name: type('string').describe('Policy Name'),
        statements: type(StatementGetResponseSchema)
          .array()
          .describe('Requirements to the Policy be applied'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPolicyEnginePoliciesId: t.procedure
    .input(
      type({
        id: 'string',
        description: type('string').describe(
          'Policy description. This description is only for internal use of identification',
        ),
        name: type('string').describe('Policy Name'),
        statements: type(StatementGetResponseSchema)
          .array()
          .describe('Requirements to the Policy be applied'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPolicyEnginePoliciesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
