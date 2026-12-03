import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const fileRouter = t.router({
  postFile: t.procedure
    .input(type({ 'include_outline?': 'boolean' }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileJson: t.procedure
    .input(
      type({
        'include_outline?': 'boolean',
        'content_length?': 'number.integer',
        'file?': 'string',
        'file_name?': 'string',
        'mimetype?': 'string',
      }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
