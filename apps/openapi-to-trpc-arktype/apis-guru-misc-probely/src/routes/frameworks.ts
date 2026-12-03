import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FrameworkSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const frameworksRouter = t.router({
  getFrameworks: t.procedure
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
        'results?': type(FrameworkSchema).array().describe('Framework objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFrameworksId: t.procedure
    .input(type({ id: IdSchema }))
    .output(FrameworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
