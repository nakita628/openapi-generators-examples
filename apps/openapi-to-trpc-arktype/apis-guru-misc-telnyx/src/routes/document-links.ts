import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocServiceDocumentLinkSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const documentLinksRouter = t.router({
  getDocumentLinks: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[document_id]?': 'string.uuid',
        'filter[linked_record_type]?': 'string',
        'filter[linked_resource_id]?': 'string.uuid',
      }),
    )
    .output(
      type({ 'data?': type(DocServiceDocumentLinkSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
