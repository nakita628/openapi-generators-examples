import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FunctionCompileRequestSchema,
  FunctionCompileResponseSchema,
  FunctionDeploymentRequestSchema,
  FunctionDeploymentResponseSchema,
  FunctionDeploymentResultResponseSchema,
  FunctionDryrunCreateResponseSchema,
  FunctionDryrunRequestSchema,
  FunctionDryrunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  postFunctionsCompile: t.procedure
    .input(FunctionCompileRequestSchema)
    .output(FunctionCompileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsDryruns: t.procedure
    .input(FunctionDryrunRequestSchema)
    .output(FunctionDryrunCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsDryrunsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FunctionDryrunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsDeployments: t.procedure
    .input(FunctionDeploymentRequestSchema)
    .output(FunctionDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsDeploymentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FunctionDeploymentResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
