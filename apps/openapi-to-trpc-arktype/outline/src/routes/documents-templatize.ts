import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const documentsTemplatizeRouter = t.router({
  postDocumentsTemplatize: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection where the template should be created',
        ),
        publish: type('boolean').describe('Whether the new template should be published'),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
