import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  SnapPackDeletionSchema,
  SnapPackEditableSchema,
  SnapPackIdSchema,
  SnapPackSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const snapPacksRouter = t.router({
  getSnapPacksSnapPackId: t.procedure.input(type({ snap_pack_id: SnapPackIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSnapPacksSnapPackId: t.procedure
    .input(type({ snap_pack_id: SnapPackIdSchema }))
    .output(SnapPackDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapPacks: t.procedure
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
        type({ 'data?': type(SnapPackSchema).array().describe('list of snap_packs') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapPacks: t.procedure
    .input(
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        body: SnapPackEditableSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
