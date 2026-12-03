import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const websocketRouter = t.router({
  getWebsocketAttach: t.procedure
    .input(type({ endpointId: 'number.integer', 'nodeName?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketExec: t.procedure
    .input(type({ endpointId: 'number.integer', 'nodeName?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketKubernetesShell: t.procedure
    .input(type({ endpointId: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketPod: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        namespace: 'string',
        podName: 'string',
        containerName: 'string',
        command: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
