import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  RoutingAtomSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure.output(type(ConnectionModelGetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConnections: t.procedure
    .input(ConnectionModelPostSchema)
    .output(ConnectionModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'string' }))
    .output(ConnectionModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      type({
        connection_id: 'string',
        event:
          "'document_predict' | 'document_evaluate' | 'document_text' | 'document_split' | 'document_delete'",
        integration: type('string')
          .and(/[A-z0-9]/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'routing?': type(RoutingAtomSchema).array(),
        'scope?': type('string')
          .and(/[A-z0-9]/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        what: "'original' | 'reply_to' | 'ready' | 'submit'",
      }),
    )
    .output(ConnectionModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
