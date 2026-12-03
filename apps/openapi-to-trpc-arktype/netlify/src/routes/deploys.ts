import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeploySchema, FileSchema, FunctionSchema } from '../components'

const t = initTRPC.create()

export const deploysRouter = t.router({
  postDeploysDeployIdCancel: t.procedure
    .input(type({ deploy_id: 'string' }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploysDeployId: t.procedure
    .input(type({ deploy_id: 'string' }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploysDeployId: t.procedure.input(type({ deploy_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeploysDeployIdLock: t.procedure
    .input(type({ deploy_id: 'string' }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploysDeployIdUnlock: t.procedure
    .input(type({ deploy_id: 'string' }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFilesPath: t.procedure
    .input(type({ deploy_id: 'string', path: 'string', 'size?': 'number.integer' }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFunctionsName: t.procedure
    .input(
      type({
        deploy_id: 'string',
        name: 'string',
        'runtime?': 'string',
        'invocation_mode?': 'string',
        'timeout?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdServerCodeSha: t.procedure
    .input(type({ deploy_id: 'string', code_sha: 'string', 'size?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdEdgeFunctionsCodeSha: t.procedure
    .input(type({ deploy_id: 'string', code_sha: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
