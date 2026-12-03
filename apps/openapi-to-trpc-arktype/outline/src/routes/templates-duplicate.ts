import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesDuplicateRouter = t.router({
  postTemplatesDuplicate: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        ),
        'title?': type('string').describe('Override the title of the duplicated template.'),
        'collectionId?': type('string.uuid | null').describe(
          "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
