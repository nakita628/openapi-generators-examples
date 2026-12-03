import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const classifierRouter = t.router({
  getClassifierBusinessBatchId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'id?': 'string',
        'progress?': 'number',
        'results?': type(
          type({
            'labels?': 'string[]',
            'logo?': 'string',
            'merchant?': 'string',
            'transaction_id?': 'string',
            'website?': 'string',
          }),
        ).array(),
        'status?': 'string',
        'updated_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassifierConsumerBatchId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'id?': 'string',
        'progress?': 'number',
        'results?': type(
          type({
            'contact?': type({ 'email?': 'string', 'phone?': 'string' }),
            'labels?': 'string[]',
            'location?': type({
              'address?': 'string',
              'city?': 'string',
              'country?': 'string',
              'lat?': 'number',
              'lon?': 'number',
              'postal_code?': 'string',
            }),
            'logo?': 'string',
            'merchant?': 'string',
            'person?': 'string',
            'rating?': type({ 'reviews?': 'number', 'value?': 'number' }),
            'transaction_id?': 'string',
            'website?': 'string',
          }),
        ).array(),
        'status?': 'string',
        'updated_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
