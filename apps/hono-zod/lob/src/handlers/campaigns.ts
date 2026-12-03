import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    sValidator(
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
    sValidator(
      'header',
      z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() }),
    ),
    sValidator('json', CampaignWritableSchema),
    sValidator(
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
  .get('/campaigns/:cmp_id', sValidator('param', z.object({ cmp_id: CmpIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/campaigns/:cmp_id', sValidator('param', z.object({ cmp_id: CmpIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/campaigns/:cmp_id',
    sValidator('param', z.object({ cmp_id: CmpIdSchema })),
    sValidator('json', CampaignUpdatableSchema),
    sValidator(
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
    sValidator('param', z.object({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
