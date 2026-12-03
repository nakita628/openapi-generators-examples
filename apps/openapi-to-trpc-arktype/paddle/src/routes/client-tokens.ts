import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClientTokenCreateSchema,
  ClientTokenSchema,
  ClientTokenStatusSchema,
  ClientTokensStatusQuerySchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const clientTokensRouter = t.router({
  getClientTokens: t.procedure
    .input(
      type({
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
        'status?': type(ClientTokensStatusQuerySchema).array(),
      }),
    )
    .output(type({ data: type(ClientTokenSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientTokens: t.procedure
    .input(ClientTokenCreateSchema)
    .output(type({ data: ClientTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientTokensClientTokenId: t.procedure
    .input(type({ client_token_id: 'string' }))
    .output(type({ data: ClientTokenSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientTokensClientTokenId: t.procedure
    .input(type({ client_token_id: 'string', status: ClientTokenStatusSchema }))
    .output(type({ data: ClientTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
