import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CampaignSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  ListSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'include?': 'string[]',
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
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(CampaignSchema).array().describe('list of campaigns') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure.input(CampaignWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCampaignsCmpId: t.procedure.input(type({ cmp_id: CmpIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCampaignsCmpId: t.procedure
    .input(type({ cmp_id: CmpIdSchema }))
    .output(
      type({
        'id?': CmpIdSchema,
        'deleted?': type('boolean').describe('True if the resource has been successfully deleted.'),
      }).describe(
        "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCmpId: t.procedure
    .input(
      type({
        cmp_id: CmpIdSchema,
        'name?': 'string',
        'description?': ResourceDescriptionSchema,
        'schedule_type?': CmpScheduleTypeSchema,
        'target_delivery_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        ),
        'send_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        ),
        'cancel_window_campaign_minutes?': type('number.integer').describe(
          'A window, in minutes, within which the campaign can be canceled.',
        ),
        'metadata?': MetadataSchema,
        'is_draft?': type('boolean').describe(
          'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
        ),
        'use_type?': CmpUseTypeSchema,
        'auto_cancel_if_ncoa?': type('boolean').describe(
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCmpIdSend: t.procedure.input(type({ cmp_id: CmpIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
