import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  PostcardDeletionSchema,
  PostcardEditableSchema,
  PostcardSchema,
  PostcardSizeSchema,
  PscIdSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const postcardsRouter = t.router({
  getPostcardsPscId: t.procedure.input(type({ psc_id: PscIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePostcardsPscId: t.procedure
    .input(type({ psc_id: PscIdSchema }))
    .output(PostcardDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostcards: t.procedure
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
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
        'size?': type(PostcardSizeSchema).array(),
        'scheduled?': 'boolean',
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(PostcardSchema).array().describe('list of postcards') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostcards: t.procedure
    .input(
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        body: PostcardEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
