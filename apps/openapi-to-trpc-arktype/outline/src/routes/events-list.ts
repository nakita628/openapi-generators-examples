import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const eventsListRouter = t.router({
  postEventsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'name?': type('string').describe(
            'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
          ),
          'actorId?': type('string.uuid').describe(
            'Filter to events performed by the selected user',
          ),
          'documentId?': type('string.uuid').describe(
            'Filter to events performed in the selected document',
          ),
          'collectionId?': type('string.uuid').describe(
            'Filter to events performed in the selected collection',
          ),
          'auditLog?': type('boolean').describe(
            'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
          ),
        }),
      ),
    )
    .output(type({ 'data?': type(EventSchema).array(), 'pagination?': PaginationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
