import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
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
    validator('header', z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() })),
    validator('json', CampaignWritableSchema),
    validator(
      'form',
      z.object({
        billing_group_id: z
          .string()
          .regex(/^bg_[a-zA-Z0-9]+$/)
          .nullable()
          .meta({ description: 'Unique identifier prefixed with `bg_`.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the campaign.' }),
        description: ResourceDescriptionSchema.exactOptional(),
        schedule_type: CmpScheduleTypeSchema,
        target_delivery_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
          })
          .exactOptional(),
        send_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
          })
          .exactOptional(),
        cancel_window_campaign_minutes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description: 'A window, in minutes, within which the campaign can be canceled.',
              }),
          )
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        use_type: CmpUseTypeSchema,
        auto_cancel_if_ncoa: z
          .stringbool()
          .meta({
            description:
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          })
          .exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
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
    validator('param', z.object({ cmp_id: CmpIdSchema })),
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
    validator('param', z.object({ cmp_id: CmpIdSchema })),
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
    validator('param', z.object({ cmp_id: CmpIdSchema })),
    validator('json', CampaignUpdatableSchema),
    validator(
      'form',
      z.object({
        name: z.string().exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        schedule_type: CmpScheduleTypeSchema.exactOptional(),
        target_delivery_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
          })
          .exactOptional(),
        send_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
          })
          .exactOptional(),
        cancel_window_campaign_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        is_draft: z
          .stringbool()
          .meta({
            description:
              'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
          })
          .exactOptional(),
        use_type: CmpUseTypeSchema.exactOptional(),
        auto_cancel_if_ncoa: z
          .stringbool()
          .meta({
            description:
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          })
          .exactOptional(),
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
    validator('param', z.object({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
