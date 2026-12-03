import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  IdSchema,
  KeySchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(KeySchema).array().describe('API key objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(APIKeySchema)
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysId: t.procedure
    .input(type({ id: IdSchema }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
