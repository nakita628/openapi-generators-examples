import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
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
    validator('header', v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) }))),
    validator('json', CampaignWritableSchema),
    validator(
      'form',
      v.object({
        billing_group_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^bg_[a-zA-Z0-9]+$/))),
            v.description('Unique identifier prefixed with `bg_`.'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the campaign.')),
        description: v.optional(ResourceDescriptionSchema),
        schedule_type: CmpScheduleTypeSchema,
        target_delivery_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
            ),
          ),
        ),
        send_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
            ),
          ),
        ),
        cancel_window_campaign_minutes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description('A window, in minutes, within which the campaign can be canceled.'),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        use_type: CmpUseTypeSchema,
        auto_cancel_if_ncoa: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
            ),
          ),
        ),
        print_speed: v.optional(PrintSpeedSchema),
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
    validator('param', v.object({ cmp_id: CmpIdSchema })),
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
    validator('param', v.object({ cmp_id: CmpIdSchema })),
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
    validator('param', v.object({ cmp_id: CmpIdSchema })),
    validator('json', CampaignUpdatableSchema),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.string(),
          description: ResourceDescriptionSchema,
          schedule_type: CmpScheduleTypeSchema,
          target_delivery_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
            ),
          ),
          send_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
            ),
          ),
          cancel_window_campaign_minutes: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('A window, in minutes, within which the campaign can be canceled.'),
          ),
          metadata: MetadataSchema,
          is_draft: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
            ),
          ),
          use_type: CmpUseTypeSchema,
          auto_cancel_if_ncoa: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
