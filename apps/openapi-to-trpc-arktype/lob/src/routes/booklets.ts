import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BookletDeletionSchema,
  BookletEditableSchema,
  BookletIdSchema,
  BookletSchema,
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const bookletsRouter = t.router({
  getBookletsBookletId: t.procedure.input(type({ booklet_id: BookletIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBookletsBookletId: t.procedure
    .input(type({ booklet_id: BookletIdSchema }))
    .output(BookletDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooklets: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': 'string[]',
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(BookletSchema).array().describe('list of booklets') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooklets: t.procedure
    .input(
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        body: BookletEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
