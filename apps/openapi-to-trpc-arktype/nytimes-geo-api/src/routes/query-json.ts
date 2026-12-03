import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const queryJsonRouter = t.router({
  getQueryJson: t.procedure
    .input(
      type({
        'name?': 'string',
        'latitude?': 'string',
        'longitude?': 'string',
        'elevation?': 'number.integer',
        'sw?': 'string',
        'query?': 'string',
        'filter?': 'string',
        'date_range?': 'string',
        'facets?': '0 | 1',
        'sort?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(type({ 'results?': type(EventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
