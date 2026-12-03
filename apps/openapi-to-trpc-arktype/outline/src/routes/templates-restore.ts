import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRestoreRouter = t.router({
  postTemplatesRestore: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
