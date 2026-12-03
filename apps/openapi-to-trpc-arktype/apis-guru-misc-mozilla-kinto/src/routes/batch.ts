import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(
      type({
        'defaults?': type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
          'path?': type('string').and(/^\//),
        }),
        requests: type(
          type({
            'body?': type({ '[string]': 'unknown' }),
            'headers?': type({ '[string]': 'unknown' }),
            'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
            path: type('string').and(/^\//),
          }),
        ).array(),
      }),
    )
    .output(
      type({
        responses: type(
          type({
            'body?': type({ '[string]': 'unknown' }),
            'headers?': type({ '[string]': 'unknown' }),
            path: 'string',
            status: 'number.integer',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
