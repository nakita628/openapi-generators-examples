import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PersonSchema, PersonSingleSchema } from '../components'

const t = initTRPC.create()

export const creatorsRouter = t.router({
  getCreators: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PersonSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreatorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(PersonSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
