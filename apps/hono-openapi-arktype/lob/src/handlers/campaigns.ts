import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MetadataSchema,
  ResourceDescriptionSchema,
  PrintSpeedSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CampaignUpdatableSchema,
  AllCampaignsResponse,
  CampaignsErrorResponse,
  CampaignDeletedResponse,
} from '../components'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    describeRoute({
      operationId: 'campaigns_list',
      summary: 'List',
      description:
        'Returns a list of your campaigns. The campaigns are returned sorted by creation date, with the most recently created campaigns appearing first.',
      tags: ['Campaigns'],
      responses: { '200': AllCampaignsResponse },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns',
    describeRoute({
      operationId: 'campaign_create',
      summary: 'Create',
      description:
        'Creates a new campaign with the provided properties. See how to launch your first campaign [here](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Campaign created successfully',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('header', type({ 'x-lang-output?': "'native' | 'match'" })),
    validator('json', CampaignWritableSchema),
    validator(
      'form',
      type({
        'billing_group_id?': type(type('string').and(/^bg_[a-zA-Z0-9]+$/))
          .or('null')
          .describe('Unique identifier prefixed with `bg_`.'),
        name: type('string').describe('Name of the campaign.'),
        'description?': ResourceDescriptionSchema,
        schedule_type: CmpScheduleTypeSchema,
        'target_delivery_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
          ),
        'send_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
          ),
        'cancel_window_campaign_minutes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          )
            .or('null')
            .describe('A window, in minutes, within which the campaign can be canceled.'),
        ),
        'metadata?': MetadataSchema,
        use_type: CmpUseTypeSchema,
        'auto_cancel_if_ncoa?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          ),
        'print_speed?': PrintSpeedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:cmp_id',
    describeRoute({
      operationId: 'campaign_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Returns a campaign object',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('param', type({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaigns/:cmp_id',
    describeRoute({
      operationId: 'campaign_delete',
      summary: 'Delete',
      description:
        "Delete an existing campaign. You need only supply the unique identifier that was returned upon campaign creation. Deleting a campaign also deletes any associated mail pieces that have been created but not sent. A campaign's `send_date` matches its associated mail pieces' `send_date`s.",
      tags: ['Campaigns'],
      responses: { '200': CampaignDeletedResponse, default: CampaignsErrorResponse },
    }),
    validator('param', type({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaigns/:cmp_id',
    describeRoute({
      operationId: 'campaign_update',
      summary: 'Update',
      description:
        'Update the details of an existing campaign. You need only supply the unique identifier that was returned upon campaign creation.',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Returns a campaign object',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('param', type({ cmp_id: CmpIdSchema })),
    validator('json', CampaignUpdatableSchema),
    validator(
      'form',
      type({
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
        'cancel_window_campaign_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('A window, in minutes, within which the campaign can be canceled.'),
        'metadata?': MetadataSchema,
        'is_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
          ),
        'use_type?': CmpUseTypeSchema,
        'auto_cancel_if_ncoa?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:cmp_id/send',
    describeRoute({
      operationId: 'campaign_send',
      summary: 'Send Campaign',
      description:
        'Sends a campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Returns a campaign object',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('param', type({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
