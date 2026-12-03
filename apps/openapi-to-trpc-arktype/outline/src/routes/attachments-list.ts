import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const attachmentsListRouter = t.router({
  postAttachmentsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'documentId?': type('string.uuid').describe(
            'Filter to attachments associated with this document.',
          ),
          'userId?': type('string.uuid').describe('Filter to attachments uploaded by this user.'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(AttachmentSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
